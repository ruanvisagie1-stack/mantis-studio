// Assemble the hero film from the Seedance clips with AVFoundation.
//
// Reads an edit list (hero-film/edit.json): for each shot, which part of
// its 5s clip to use, how long it plays on screen (the speed follows from
// that), and how it arrives (hard cut, cross-dissolve, or a short colour
// flash). Adds a fade in from black at the start and holds black at the
// end so the loop joins cleanly. Optional sound cues (voice lines, sound
// effects) are each placed at their own time; --mute leaves them out for
// the website loop.
//
// Usage (from the mantis-studio folder):
//   swift scripts/assemble_hero.swift hero-film/edit.json hero-film/hero-16x9.mp4 --mute
//   swift scripts/assemble_hero.swift hero-film/edit.json hero-film/hero-9x16.mp4 --vertical --mute
//   swift scripts/assemble_hero.swift hero-film/edit.json hero-film/social-16x9.mp4
//   swift scripts/assemble_hero.swift hero-film/edit-social.json hero-film/social-4x5.mp4 --feed

import AVFoundation
import CoreGraphics
import Foundation

struct Arrival: Decodable {
    let type: String          // "cut" | "dissolve" | "flash"
    let seconds: Double?      // dissolve overlap or flash length
    let color: String?        // flash colour, "#RRGGBB"
}

/// A different slice of the clip for the 9:16 cut only, for a shot whose
/// subject outgrows the narrow centre crop (e.g. a push-in).
struct VerticalOverride: Decodable {
    let start: Double?
    let end: Double?
}

/// Dim a shot toward black over its last `seconds`, ending at opacity `to`
/// (a grade fade inside the shot, not a cut).
struct Dim: Decodable {
    let seconds: Double
    let to: Double
}

struct Shot: Decodable {
    let clip: String          // path relative to the edit list
    let start: Double         // seconds into the clip
    let end: Double
    let duration: Double      // seconds on screen
    let arrive: Arrival?
    let vertical: VerticalOverride?
    let dim: Dim?

    /// The clip slice to use for a frame: the 9:16 override if any.
    func range(for frame: Frame) -> (start: Double, end: Double) {
        guard frame == .vertical, let v = vertical else { return (start, end) }
        return (v.start ?? start, v.end ?? end)
    }
}

/// One piece of sound: a slice of an audio file placed on the timeline.
struct Cue: Decodable {
    let file: String          // path relative to the edit list
    let start: Double         // seconds into the file
    let end: Double
    let at: Double            // where it plays in the film
    let gain: Float?          // 1.0 = as recorded
}

struct EditList: Decodable {
    let fps: Int32
    let fadeIn: Double
    let fadeOut: Double?      // last shot fades to black over this many seconds
    let tailBlack: Double
    let shots: [Shot]
    let sound: [Cue]?
}

/// The fades at the two ends of the film, in seconds.
struct Fades {
    let fadeIn: Double
    let fadeOut: Double
}

/// A placed shot: which composition track holds it, where it sits, and how
/// it arrives (dissolve overlap, or a colour flash of the given length).
struct Placed {
    let track: AVMutableCompositionTrack
    let range: CMTimeRange
    let dissolveIn: Double
    let flashIn: Double
    let flashColor: CGColor
    let dim: Dim?
    let sourceSize: CGSize    // the clip's own frame size, so mixed sizes each fill the frame
}

func seconds(_ s: Double) -> CMTime { CMTime(seconds: s, preferredTimescale: 600) }

func cgColor(hex: String) -> CGColor {
    let v = UInt32(hex.dropFirst(), radix: 16) ?? 0xFFFFFF
    return CGColor(srgbRed: CGFloat((v >> 16) & 0xFF) / 255, green: CGFloat((v >> 8) & 0xFF) / 255,
                   blue: CGFloat(v & 0xFF) / 255, alpha: 1)
}

/// Lay every shot onto two alternating tracks so dissolves can overlap.
func place(_ edit: EditList, base: URL, frame: Frame, into comp: AVMutableComposition) async throws -> [Placed] {
    let tracks = (0..<2).map { _ in comp.addMutableTrack(withMediaType: .video, preferredTrackID: kCMPersistentTrackID_Invalid)! }
    var placed: [Placed] = []
    var cursor = 0.0
    var lastSource: AVAssetTrack?
    for (i, shot) in edit.shots.enumerated() {
        let asset = AVURLAsset(url: base.appendingPathComponent(shot.clip))
        guard let src = try await asset.loadTracks(withMediaType: .video).first else {
            throw NSError(domain: "assemble", code: 1, userInfo: [NSLocalizedDescriptionKey: "No video in \(shot.clip)"])
        }
        lastSource = src
        let sourceSize = try await src.load(.naturalSize)
        let overlap = shot.arrive?.type == "dissolve" ? (shot.arrive?.seconds ?? 0) : 0
        let at = seconds(cursor - overlap)
        let track = tracks[i % 2]
        let slice = shot.range(for: frame)
        try track.insertTimeRange(CMTimeRange(start: seconds(slice.start), end: seconds(slice.end)), of: src, at: at)
        // Reason: scaling the inserted range speeds the take up (or slows it
        // down) so the chosen part of the clip fills exactly its slot.
        track.scaleTimeRange(CMTimeRange(start: at, duration: seconds(slice.end - slice.start)), toDuration: seconds(shot.duration))
        let flash = shot.arrive?.type == "flash" ? (shot.arrive?.seconds ?? 0.12) : 0
        placed.append(Placed(track: track, range: CMTimeRange(start: at, duration: seconds(shot.duration)), dissolveIn: overlap,
                             flashIn: flash, flashColor: cgColor(hex: shot.arrive?.color ?? "#FFFFFF"), dim: shot.dim,
                             sourceSize: sourceSize))
        cursor += shot.duration - overlap
    }
    // Reason: the exporter trims trailing empty time, which would drop the
    // black hold and break the loop length. Fill the tail with real frames
    // on the free track; no instruction shows them, so it renders black.
    if let src = lastSource, edit.tailBlack > 0 {
        let tail = CMTimeRange(start: .zero, duration: seconds(edit.tailBlack))
        try tracks[edit.shots.count % 2].insertTimeRange(tail, of: src, at: seconds(cursor))
    }
    return placed
}

/// How visible shot `i` is at time `t`, from 0 to 1. Every effect is an
/// opacity change over the instruction's background colour: the fade in
/// from black, the fade out to black on the last shot, the dissolve out
/// under the next shot, and the colour flash (the outgoing shot fades to
/// the flash colour, the incoming fades up out of it). Each piece is
/// linear, so ramping between two instruction boundaries reproduces it
/// exactly.
func opacity(of i: Int, at t: Double, in placed: [Placed], fades: Fades) -> Float {
    let shot = placed[i]
    let start = shot.range.start.seconds, end = shot.range.end.seconds
    var value = 1.0
    if i == 0 && fades.fadeIn > 0 { value *= min(1, max(0, t / fades.fadeIn)) }
    if i == placed.count - 1 && fades.fadeOut > 0 { value *= min(1, max(0, (end - t) / fades.fadeOut)) }
    if shot.flashIn > 0 { value *= min(1, max(0, (t - start) / (shot.flashIn / 2))) }
    if let dim = shot.dim, dim.seconds > 0 {
        let progress = min(1, max(0, (t - (end - dim.seconds)) / dim.seconds))
        value *= 1 - (1 - dim.to) * progress
    }
    if i + 1 < placed.count {
        let next = placed[i + 1]
        if next.dissolveIn > 0 { value *= min(1, max(0, (end - t) / next.dissolveIn)) }
        if next.flashIn > 0 { value *= min(1, max(0, (next.range.start.seconds - t) / (next.flashIn / 2))) }
    }
    return Float(value)
}

/// Scale a clip to fill the output frame and centre-crop the overflow.
/// Reason: 9:16 and 4:5 versions of the 16:9 hero film are centre crops, and
/// the reel mixes 720p clips with 1080p still clips, so each shot is scaled
/// from its own size rather than one size per edit list.
func fill(_ src: CGSize, into size: CGSize) -> CGAffineTransform {
    let scale = max(size.width / src.width, size.height / src.height)
    return CGAffineTransform(translationX: -(src.width * scale - size.width) / 2,
                             y: -(src.height * scale - size.height) / 2).scaledBy(x: scale, y: scale)
}

/// One instruction per stretch of the timeline between effect boundaries.
/// Where two shots overlap (a dissolve), the outgoing shot sits on top and
/// fades out over the incoming one. Flash windows use the flash colour as
/// background; everything else sits on black.
func instructions(for placed: [Placed], total: CMTime, fades: Fades, size: CGSize) -> [AVMutableVideoCompositionInstruction] {
    let flashes = placed.filter { $0.flashIn > 0 }.map { ($0.range.start.seconds, $0.flashIn / 2, $0.flashColor) }
    let fadeOutStart = placed.last!.range.end.seconds - fades.fadeOut
    var marks = Set(placed.flatMap { [$0.range.start.seconds, $0.range.end.seconds] } + [0, fades.fadeIn, fadeOutStart, total.seconds])
    marks.formUnion(placed.compactMap { p in p.dim.map { p.range.end.seconds - $0.seconds } })
    flashes.forEach { cut, half, _ in marks.formUnion([cut - half, cut + half]) }
    let cuts = marks.filter { $0 >= 0 && $0 <= total.seconds }.sorted()
    return zip(cuts, cuts.dropFirst()).map { from, to in
        let middle = (from + to) / 2
        let active = placed.indices.filter { placed[$0].range.containsTime(seconds(middle)) }
        let layers = active.map { i -> AVMutableVideoCompositionLayerInstruction in
            let layer = AVMutableVideoCompositionLayerInstruction(assetTrack: placed[i].track)
            layer.setTransform(fill(placed[i].sourceSize, into: size), at: seconds(from))
            layer.setOpacityRamp(fromStartOpacity: opacity(of: i, at: from, in: placed, fades: fades),
                                 toEndOpacity: opacity(of: i, at: to, in: placed, fades: fades),
                                 timeRange: CMTimeRange(start: seconds(from), end: seconds(to)))
            return layer
        }
        let instruction = AVMutableVideoCompositionInstruction()
        instruction.timeRange = CMTimeRange(start: seconds(from), end: seconds(to))
        instruction.backgroundColor = flashes.first { abs(middle - $0.0) < $0.1 }?.2 ?? CGColor(gray: 0, alpha: 1)
        // Reason: layer instructions are drawn first-on-top; the earlier
        // (outgoing) shot must cover the incoming one during a dissolve.
        instruction.layerInstructions = layers
        return instruction
    }
}

/// Put every sound cue on its own audio track (cues may overlap, e.g. a
/// voice line over an effect) and return the mix that sets each one's gain.
func placeSound(_ cues: [Cue], base: URL, into comp: AVMutableComposition, total: CMTime) async throws -> AVAudioMix {
    var params: [AVMutableAudioMixInputParameters] = []
    for cue in cues {
        let asset = AVURLAsset(url: base.appendingPathComponent(cue.file))
        guard let src = try await asset.loadTracks(withMediaType: .audio).first else {
            throw NSError(domain: "assemble", code: 3, userInfo: [NSLocalizedDescriptionKey: "No audio in \(cue.file)"])
        }
        // Reason: a cue running past the black tail would lengthen the film
        // and break the loop timing, so clip it at the end.
        let length = min(cue.end - cue.start, total.seconds - cue.at)
        guard length > 0 else { continue }
        let track = comp.addMutableTrack(withMediaType: .audio, preferredTrackID: kCMPersistentTrackID_Invalid)!
        try track.insertTimeRange(CMTimeRange(start: seconds(cue.start), duration: seconds(length)), of: src, at: seconds(cue.at))
        let p = AVMutableAudioMixInputParameters(track: track)
        p.setVolume(cue.gain ?? 1, at: .zero)
        params.append(p)
    }
    let mix = AVMutableAudioMix()
    mix.inputParameters = params
    return mix
}

/// Output frame: 16:9 landscape, 9:16 phone (--vertical) or 4:5 feed (--feed).
enum Frame {
    case landscape, vertical, feed

    var size: CGSize {
        switch self {
        case .landscape: return CGSize(width: 1920, height: 1080)
        case .vertical: return CGSize(width: 1080, height: 1920)
        case .feed: return CGSize(width: 1080, height: 1350)
        }
    }
}

func assemble(editPath: String, outPath: String, frame: Frame, mute: Bool) async throws {
    let editURL = URL(fileURLWithPath: editPath)
    let base = editURL.deletingLastPathComponent()
    let edit = try JSONDecoder().decode(EditList.self, from: Data(contentsOf: editURL))
    let comp = AVMutableComposition()
    let placed = try await place(edit, base: base, frame: frame, into: comp)
    let total = CMTimeAdd(placed.last!.range.end, seconds(edit.tailBlack))
    let mix = mute ? nil : try await placeSound(edit.sound ?? [], base: base, into: comp, total: total)

    let size = frame.size
    let video = AVMutableVideoComposition()
    video.renderSize = size
    video.frameDuration = CMTime(value: 1, timescale: edit.fps)
    // Reason: fades and flashes are opacity ramps inside the composition,
    // not a Core Animation overlay; the overlay route rendered blank white
    // 16:9 frames on this macOS (see the 2026-09-25 test renders).
    video.instructions = instructions(for: placed, total: total, fades: Fades(fadeIn: edit.fadeIn, fadeOut: edit.fadeOut ?? 0),
                                      size: size)

    let out = URL(fileURLWithPath: outPath)
    try? FileManager.default.removeItem(at: out)
    guard let export = AVAssetExportSession(asset: comp, presetName: AVAssetExportPresetHighestQuality) else {
        throw NSError(domain: "assemble", code: 2, userInfo: [NSLocalizedDescriptionKey: "Cannot create export session"])
    }
    export.videoComposition = video
    export.audioMix = mix
    try await export.export(to: out, as: .mp4)
    let sound = mute ? "muted" : "\(edit.sound?.count ?? 0) sound cues"
    print("Saved \(outPath) (\(String(format: "%.1f", total.seconds))s, \(Int(size.width))x\(Int(size.height)), \(sound))")
}

let args = CommandLine.arguments
guard args.count >= 3 else {
    print("Usage: swift scripts/assemble_hero.swift <edit.json> <out.mp4> [--vertical | --feed] [--mute]")
    exit(1)
}
do {
    let frame: Frame = args.contains("--vertical") ? .vertical : args.contains("--feed") ? .feed : .landscape
    try await assemble(editPath: args[1], outPath: args[2], frame: frame, mute: args.contains("--mute"))
} catch {
    print("Failed: \(error.localizedDescription)")
    exit(1)
}
