// Burn the narrator captions into a rendered cut of the hero film.
//
// Reads the "captions" list from the edit list (text, in, out in film
// seconds), draws each line in Switzer (the site's typeface) in off-white
// #F7F1ED over a soft dark scrim, fades it in and out, and composites it
// onto every frame with Core Image. Audio passes through untouched.
// Caption size and height follow the frame: 16:9, 4:5 feed, or 9:16 (kept
// above the Reels / Stories interface).
//
// Usage (from the mantis-studio folder):
//   swift scripts/burn_captions.swift hero-film/edit-social.json in.mp4 out.mp4

import AVFoundation
import CoreImage
import CoreText
import Foundation

struct Caption: Decodable {
    let text: String
    let `in`: Double
    let out: Double
}

/// A transparent PNG (e.g. the wordmark) shown over a time window, centred
/// at (x, y) in pixels from the frame's top-left, scaled to `width`.
struct Overlay: Decodable {
    let image: String         // path relative to the edit list
    let `in`: Double
    let out: Double
    let x: Double
    let y: Double
    let width: Double
    let fade: Double?         // fade in/out seconds; 0 switches hard (e.g. a ticking counter)
}

struct CaptionList: Decodable {
    let captions: [Caption]
    let overlays: [Overlay]?
}

let fade = 0.25
let offWhite = CGColor(srgbRed: 0xF7 / 255, green: 0xF1 / 255, blue: 0xED / 255, alpha: 1)

/// Switzer from the site's own font files, at a medium weight; Helvetica
/// Neue if the file cannot be read.
func captionFont(size: CGFloat, root: URL) -> CTFont {
    let file = root.appendingPathComponent("src/fonts/switzer/Switzer-Variable.woff2")
    if let data = try? Data(contentsOf: file),
       let descriptors = CTFontManagerCreateFontDescriptorsFromData(data as CFData) as? [CTFontDescriptor],
       let base = descriptors.first {
        // Reason: 'wght' axis tag as a number; 500 reads clearly at caption
        // size without looking heavy against the film.
        let weighted = CTFontDescriptorCreateCopyWithVariation(base, 0x7767_6874 as CFNumber, 500)
        return CTFontCreateWithFontDescriptor(weighted, size, nil)
    }
    return CTFontCreateWithName("HelveticaNeue-Medium" as CFString, size, nil)
}

/// Font size and baseline height for a frame.
func layout(for size: CGSize) -> (font: CGFloat, baseline: CGFloat) {
    if size.width > size.height { return (58, 104) }          // 16:9
    // 9:16: baseline 31% up the frame (was 470, 24%), so a long Reels /
    // TikTok post caption expanding over the bottom never reaches it.
    if size.height / size.width > 1.5 { return (62, 600) }
    return (56, 150)                                          // 4:5
}

/// Draw one caption, with its scrim, into a transparent full-frame image.
func render(_ text: String, size: CGSize, root: URL) -> CIImage {
    let (fontSize, baseline) = layout(for: size)
    let ctx = CGContext(data: nil, width: Int(size.width), height: Int(size.height), bitsPerComponent: 8, bytesPerRow: 0,
                        space: CGColorSpace(name: CGColorSpace.sRGB)!,
                        bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
    // Scrim: black from 70% at the bottom edge to clear above the caption,
    // so the off-white line holds up over the bright studio shots.
    let top = baseline + fontSize * 3.2
    let scrim = CGGradient(colorsSpace: CGColorSpace(name: CGColorSpace.sRGB)!,
                           colors: [CGColor(gray: 0, alpha: 0.7), CGColor(gray: 0, alpha: 0.5), CGColor(gray: 0, alpha: 0)] as CFArray,
                           locations: [0, baseline / top, 1])!
    ctx.drawLinearGradient(scrim, start: .zero, end: CGPoint(x: 0, y: top), options: [])

    let attrs: [NSAttributedString.Key: Any] = [
        NSAttributedString.Key(kCTFontAttributeName as String): captionFont(size: fontSize, root: root),
        NSAttributedString.Key(kCTForegroundColorAttributeName as String): offWhite,
        NSAttributedString.Key(kCTKernAttributeName as String): fontSize * 0.01,
    ]
    let line = CTLineCreateWithAttributedString(NSAttributedString(string: text, attributes: attrs))
    let width = CTLineGetTypographicBounds(line, nil, nil, nil)
    ctx.setShadow(offset: .zero, blur: fontSize * 0.45, color: CGColor(gray: 0, alpha: 0.85))
    ctx.textPosition = CGPoint(x: (size.width - width) / 2, y: baseline)
    CTLineDraw(line, ctx)
    return CIImage(cgImage: ctx.makeImage()!)
}

/// How visible a caption or overlay is at time t: fades in and out over
/// `fade`, except that one running to the film's end holds to the last frame.
func alpha(from start: Double, to end: Double, at t: Double, filmEnd: Double, fade: Double) -> Double {
    guard t >= start, t < end else { return 0 }
    guard fade > 0 else { return 1 }
    let fadeOut = end >= filmEnd - 0.01 ? 1 : (end - t) / fade
    return min(1, (t - start) / fade, fadeOut)
}

/// Place an overlay image, scaled and centred in a full-frame transparent image.
func render(_ o: Overlay, size: CGSize, base: URL) throws -> CIImage {
    guard let image = CIImage(contentsOf: base.appendingPathComponent(o.image)) else {
        throw NSError(domain: "captions", code: 3, userInfo: [NSLocalizedDescriptionKey: "Cannot read \(o.image)"])
    }
    let s = o.width / image.extent.width
    let w = image.extent.width * s, h = image.extent.height * s
    // Reason: Core Image's origin is bottom-left; the edit list uses top-left.
    return image.transformed(by: CGAffineTransform(scaleX: s, y: s)
        .concatenating(CGAffineTransform(translationX: o.x - w / 2, y: size.height - o.y - h / 2)))
}

/// Fade an image by multiplying all four channels (premultiplied alpha).
func faded(_ image: CIImage, by a: Double) -> CIImage {
    image.applyingFilter("CIColorMatrix", parameters: [
        "inputRVector": CIVector(x: CGFloat(a), y: 0, z: 0, w: 0),
        "inputGVector": CIVector(x: 0, y: CGFloat(a), z: 0, w: 0),
        "inputBVector": CIVector(x: 0, y: 0, z: CGFloat(a), w: 0),
        "inputAVector": CIVector(x: 0, y: 0, z: 0, w: CGFloat(a)),
    ])
}

func burn(editPath: String, inPath: String, outPath: String) async throws {
    let root = URL(fileURLWithPath: FileManager.default.currentDirectoryPath)
    let list = try JSONDecoder().decode(CaptionList.self, from: Data(contentsOf: URL(fileURLWithPath: editPath)))
    let asset = AVURLAsset(url: URL(fileURLWithPath: inPath))
    guard let track = try await asset.loadTracks(withMediaType: .video).first else {
        throw NSError(domain: "captions", code: 1, userInfo: [NSLocalizedDescriptionKey: "No video in \(inPath)"])
    }
    let size = try await track.load(.naturalSize)
    let filmEnd = try await asset.load(.duration).seconds
    let base = URL(fileURLWithPath: editPath).deletingLastPathComponent()
    // Every timed layer as (in, out, fade, image), captions first, overlays on top.
    let layers = list.captions.map { ($0.in, $0.out, fade, render($0.text, size: size, root: root)) }
        + (try (list.overlays ?? []).map { ($0.in, $0.out, $0.fade ?? fade, try render($0, size: size, base: base)) })

    let video = try await AVMutableVideoComposition.videoComposition(with: asset) { request in
        let t = request.compositionTime.seconds
        var frame = request.sourceImage
        for (start, end, layerFade, image) in layers {
            let a = alpha(from: start, to: end, at: t, filmEnd: filmEnd, fade: layerFade)
            guard a > 0 else { continue }
            frame = faded(image, by: a).composited(over: frame)
        }
        request.finish(with: frame.cropped(to: request.sourceImage.extent), context: nil)
    }

    let out = URL(fileURLWithPath: outPath)
    try? FileManager.default.removeItem(at: out)
    guard let export = AVAssetExportSession(asset: asset, presetName: AVAssetExportPresetHighestQuality) else {
        throw NSError(domain: "captions", code: 2, userInfo: [NSLocalizedDescriptionKey: "Cannot create export session"])
    }
    export.videoComposition = video
    try await export.export(to: out, as: .mp4)
    print("Saved \(outPath) (\(list.captions.count) captions, \(list.overlays?.count ?? 0) overlays, \(Int(size.width))x\(Int(size.height)))")
}

let args = CommandLine.arguments
guard args.count >= 4 else {
    print("Usage: swift scripts/burn_captions.swift <edit.json> <in.mp4> <out.mp4>")
    exit(1)
}
do {
    try await burn(editPath: args[1], inPath: args[2], outPath: args[3])
} catch {
    print("Failed: \(error.localizedDescription)")
    exit(1)
}
