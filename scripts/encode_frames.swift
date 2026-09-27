// Encode a folder of numbered PNG frames (000.png, 001.png, ...) as an
// H.264 web video: video only, moov atom up front. Used for router loops
// assembled frame by frame (e.g. a clean stretch of a Seedance clip with a
// crossfaded seam, see TASK.md / routers.ts).
//
// Usage (from the mantis-studio folder):
//   swift scripts/encode_frames.swift <frames-dir> <out.mp4> <fps> <kbps>

import AVFoundation
import CoreImage
import Foundation

func fail(_ message: String) -> Never {
    FileHandle.standardError.write(Data("Failed: \(message)\n".utf8))
    exit(1)
}

let args = CommandLine.arguments
guard args.count == 5, let fps = Int32(args[3]), let kbps = Int(args[4]) else {
    fail("usage: encode_frames.swift <frames-dir> <out.mp4> <fps> <kbps>")
}
let dir = URL(fileURLWithPath: args[1]), output = URL(fileURLWithPath: args[2])
let files = ((try? FileManager.default.contentsOfDirectory(atPath: dir.path)) ?? [])
    .filter { $0.hasSuffix(".png") }
    .sorted()
guard let first = files.first, let firstImage = CIImage(contentsOf: dir.appendingPathComponent(first)) else {
    fail("no PNG frames in \(args[1])")
}
let width = Int(firstImage.extent.width), height = Int(firstImage.extent.height)
guard width % 2 == 0, height % 2 == 0 else { fail("frame size \(width)x\(height) must be even") }

try? FileManager.default.removeItem(at: output)
let writer = try AVAssetWriter(outputURL: output, fileType: .mp4)
writer.shouldOptimizeForNetworkUse = true
let input = AVAssetWriterInput(mediaType: .video, outputSettings: [
    AVVideoCodecKey: AVVideoCodecType.h264,
    AVVideoWidthKey: width,
    AVVideoHeightKey: height,
    AVVideoCompressionPropertiesKey: [
        AVVideoAverageBitRateKey: kbps * 1000,
        AVVideoProfileLevelKey: AVVideoProfileLevelH264HighAutoLevel,
        AVVideoExpectedSourceFrameRateKey: fps,
    ],
])
input.expectsMediaDataInRealTime = false
let adaptor = AVAssetWriterInputPixelBufferAdaptor(assetWriterInput: input, sourcePixelBufferAttributes: [
    kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA,
    kCVPixelBufferWidthKey as String: width,
    kCVPixelBufferHeightKey as String: height,
])
writer.add(input)
writer.startWriting()
writer.startSession(atSourceTime: .zero)

let context = CIContext()
for (i, name) in files.enumerated() {
    guard let image = CIImage(contentsOf: dir.appendingPathComponent(name)), let pool = adaptor.pixelBufferPool else {
        fail("cannot read \(name)")
    }
    var buffer: CVPixelBuffer?
    CVPixelBufferPoolCreatePixelBuffer(nil, pool, &buffer)
    guard let pixels = buffer else { fail("cannot allocate a frame") }
    context.render(image, to: pixels)
    while !input.isReadyForMoreMediaData { usleep(2000) }
    guard adaptor.append(pixels, withPresentationTime: CMTime(value: CMTimeValue(i), timescale: fps)) else {
        fail(writer.error?.localizedDescription ?? "cannot write \(name)")
    }
}
input.markAsFinished()
await writer.finishWriting()
guard writer.status == .completed else { fail(writer.error?.localizedDescription ?? "writer did not complete") }
print("Saved \(args[2]) (\(width)x\(height), \(files.count) frames at \(fps) fps)")
