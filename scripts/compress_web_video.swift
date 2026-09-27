// Re-encode a video for the web: H.264 at a set size and bitrate, video
// only (the site hero is muted), with the moov atom up front so playback
// starts before the whole file has downloaded.
//
// Usage (from the mantis-studio folder):
//   swift scripts/compress_web_video.swift <in.mp4> <out.mp4> <width> <height> <kbps>
//   swift scripts/compress_web_video.swift hero-film/export/web-16x9.mp4 public/hero/hero-16x9.mp4 1920 1080 3000

import AVFoundation
import Foundation

func fail(_ message: String) -> Never {
    FileHandle.standardError.write(Data("Failed: \(message)\n".utf8))
    exit(1)
}

let args = CommandLine.arguments
guard args.count == 6, let width = Int(args[3]), let height = Int(args[4]), let kbps = Int(args[5]) else {
    fail("usage: compress_web_video.swift <in> <out> <width> <height> <kbps>")
}
let input = URL(fileURLWithPath: args[1]), output = URL(fileURLWithPath: args[2])

let asset = AVURLAsset(url: input)
guard let track = try await asset.loadTracks(withMediaType: .video).first else { fail("no video track in \(args[1])") }
let fps = try await track.load(.nominalFrameRate)

let reader = try AVAssetReader(asset: asset)
let readerOutput = AVAssetReaderTrackOutput(track: track, outputSettings: [
    kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_420YpCbCr8BiPlanarVideoRange,
])
reader.add(readerOutput)

try? FileManager.default.removeItem(at: output)
try FileManager.default.createDirectory(at: output.deletingLastPathComponent(), withIntermediateDirectories: true)
let writer = try AVAssetWriter(outputURL: output, fileType: .mp4)
// Reason: puts the moov atom at the start so the browser can begin playing
// the hero while the rest of the file streams in.
writer.shouldOptimizeForNetworkUse = true
let writerInput = AVAssetWriterInput(mediaType: .video, outputSettings: [
    AVVideoCodecKey: AVVideoCodecType.h264,
    AVVideoWidthKey: width,
    AVVideoHeightKey: height,
    AVVideoScalingModeKey: AVVideoScalingModeResizeAspectFill,
    AVVideoCompressionPropertiesKey: [
        AVVideoAverageBitRateKey: kbps * 1000,
        AVVideoProfileLevelKey: AVVideoProfileLevelH264HighAutoLevel,
        // Reason: a keyframe every second keeps the loop point and seeking clean.
        AVVideoMaxKeyFrameIntervalKey: Int(fps.rounded()),
        AVVideoExpectedSourceFrameRateKey: Int(fps.rounded()),
    ],
])
writerInput.expectsMediaDataInRealTime = false
writer.add(writerInput)

guard reader.startReading() else { fail(reader.error?.localizedDescription ?? "cannot read \(args[1])") }
writer.startWriting()
writer.startSession(atSourceTime: .zero)
while let sample = readerOutput.copyNextSampleBuffer() {
    while !writerInput.isReadyForMoreMediaData { usleep(2000) }
    guard writerInput.append(sample) else { fail(writer.error?.localizedDescription ?? "cannot write frame") }
}
writerInput.markAsFinished()
await writer.finishWriting()
guard writer.status == .completed else { fail(writer.error?.localizedDescription ?? "writer did not complete") }

let bytes = (try? FileManager.default.attributesOfItem(atPath: output.path)[.size] as? Int) ?? 0
print(String(format: "Saved %@ (%dx%d, %d kbps, %.1f MB)", args[2], width, height, kbps, Double(bytes) / 1_048_576))
