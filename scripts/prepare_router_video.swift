// Prepare a router (connector machine) clip for the page: crop the
// Seedance frame down to the machine, scale each colour channel so the
// render's off-white backdrop lands exactly on the page colour (#F7F1ED),
// and re-encode as H.264 (video only, moov atom up front). The renders
// come back with a slightly pink off-white backdrop that would otherwise
// show as a box on the page.
//
// Usage (from the mantis-studio folder):
//   swift scripts/prepare_router_video.swift <in.mp4> <out.mp4> <x> <y> <w> <h> <bgR> <bgG> <bgB> <kbps>
// x/y/w/h: crop in source pixels (top-left origin). bgR/G/B: the render's
// backdrop colour (0-255), sampled from the frame corners.

import AVFoundation
import CoreImage
import Foundation

func fail(_ message: String) -> Never {
    FileHandle.standardError.write(Data("Failed: \(message)\n".utf8))
    exit(1)
}

let pageColor: [CGFloat] = [247, 241, 237]

let args = CommandLine.arguments
guard args.count == 11,
      let cx = Int(args[3]), let cy = Int(args[4]), let cw = Int(args[5]), let ch = Int(args[6]),
      let br = Double(args[7]), let bgG = Double(args[8]), let bb = Double(args[9]), let kbps = Int(args[10]),
      cw % 2 == 0, ch % 2 == 0
else {
    fail("usage: prepare_router_video.swift <in> <out> <x> <y> <w> <h> <bgR> <bgG> <bgB> <kbps> (w and h even)")
}
let input = URL(fileURLWithPath: args[1]), output = URL(fileURLWithPath: args[2])

let asset = AVURLAsset(url: input)
guard let track = try await asset.loadTracks(withMediaType: .video).first else { fail("no video track in \(args[1])") }
let fps = try await track.load(.nominalFrameRate)
let size = try await track.load(.naturalSize)
guard cx >= 0, cy >= 0, cx + cw <= Int(size.width), cy + ch <= Int(size.height) else {
    fail("crop \(cx),\(cy) \(cw)x\(ch) is outside the \(Int(size.width))x\(Int(size.height)) frame")
}

let reader = try AVAssetReader(asset: asset)
let readerOutput = AVAssetReaderTrackOutput(track: track, outputSettings: [
    kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA,
])
reader.add(readerOutput)

try? FileManager.default.removeItem(at: output)
try FileManager.default.createDirectory(at: output.deletingLastPathComponent(), withIntermediateDirectories: true)
let writer = try AVAssetWriter(outputURL: output, fileType: .mp4)
writer.shouldOptimizeForNetworkUse = true
let writerInput = AVAssetWriterInput(mediaType: .video, outputSettings: [
    AVVideoCodecKey: AVVideoCodecType.h264,
    AVVideoWidthKey: cw,
    AVVideoHeightKey: ch,
    AVVideoCompressionPropertiesKey: [
        AVVideoAverageBitRateKey: kbps * 1000,
        AVVideoProfileLevelKey: AVVideoProfileLevelH264HighAutoLevel,
        AVVideoExpectedSourceFrameRateKey: fps,
    ],
])
writerInput.expectsMediaDataInRealTime = false
let adaptor = AVAssetWriterInputPixelBufferAdaptor(assetWriterInput: writerInput, sourcePixelBufferAttributes: [
    kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA,
    kCVPixelBufferWidthKey as String: cw,
    kCVPixelBufferHeightKey as String: ch,
])
writer.add(writerInput)

// Reason: a per-channel gain (not an offset) keeps blacks black while
// moving the backdrop exactly onto the page colour.
let gains = [pageColor[0] / br, pageColor[1] / bgG, pageColor[2] / bb].map { CGFloat($0) }
let context = CIContext(options: [.workingColorSpace: NSNull()])
// Core Image's origin is bottom-left.
let cropRect = CGRect(x: cx, y: Int(size.height) - cy - ch, width: cw, height: ch)

guard reader.startReading() else { fail(reader.error?.localizedDescription ?? "cannot read \(args[1])") }
writer.startWriting()
writer.startSession(atSourceTime: .zero)
var frames = 0
while let sample = readerOutput.copyNextSampleBuffer() {
    guard let pixels = CMSampleBufferGetImageBuffer(sample), let pool = adaptor.pixelBufferPool else { continue }
    let graded = CIImage(cvPixelBuffer: pixels)
        .cropped(to: cropRect)
        .transformed(by: CGAffineTransform(translationX: -cropRect.minX, y: -cropRect.minY))
        .applyingFilter("CIColorMatrix", parameters: [
            "inputRVector": CIVector(x: gains[0], y: 0, z: 0, w: 0),
            "inputGVector": CIVector(x: 0, y: gains[1], z: 0, w: 0),
            "inputBVector": CIVector(x: 0, y: 0, z: gains[2], w: 0),
        ])
    var out: CVPixelBuffer?
    CVPixelBufferPoolCreatePixelBuffer(nil, pool, &out)
    guard let buffer = out else { fail("cannot allocate an output frame") }
    context.render(graded, to: buffer)
    while !writerInput.isReadyForMoreMediaData { usleep(2000) }
    guard adaptor.append(buffer, withPresentationTime: CMSampleBufferGetPresentationTimeStamp(sample)) else {
        fail(writer.error?.localizedDescription ?? "cannot write frame")
    }
    frames += 1
}
writerInput.markAsFinished()
await writer.finishWriting()
guard writer.status == .completed else { fail(writer.error?.localizedDescription ?? "writer did not complete") }
let bytes = (try? FileManager.default.attributesOfItem(atPath: output.path)[.size] as? Int) ?? 0
print("Saved \(args[2]) (\(cw)x\(ch), \(frames) frames, \(kbps) kbps, \(String(format: "%.1f", Double(bytes) / 1_048_576)) MB)")
