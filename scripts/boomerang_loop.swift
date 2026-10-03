import AVFoundation
import CoreImage
import AppKit
let a = CommandLine.arguments
let asset = AVURLAsset(url: URL(fileURLWithPath: a[1]))
let track = asset.tracks(withMediaType: .video)[0]
let fps = track.nominalFrameRate
let size = track.naturalSize
print("fps", fps, "size", size, "bitrate", track.estimatedDataRate)
let reader = try! AVAssetReader(asset: asset)
let out = AVAssetReaderTrackOutput(track: track, outputSettings: [kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA])
reader.add(out); reader.startReading()
var frames: [CVPixelBuffer] = []
while let sb = out.copyNextSampleBuffer() { if let pb = CMSampleBufferGetImageBuffer(sb) { frames.append(pb) } }
print("frames", frames.count)
// poster: frame 0
let ci = CIImage(cvPixelBuffer: frames[0])
let ctx = CIContext()
try! ctx.writeJPEGRepresentation(of: ci, to: URL(fileURLWithPath: a[3]), colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!, options: [kCGImageDestinationLossyCompressionQuality as CIImageRepresentationOption: 0.86])
// forward, then reverse without repeating either end frame
let seq = frames + frames.reversed().dropFirst().dropLast()
let url = URL(fileURLWithPath: a[2]); try? FileManager.default.removeItem(at: url)
let w = try! AVAssetWriter(outputURL: url, fileType: .mp4)
let input = AVAssetWriterInput(mediaType: .video, outputSettings: [
  AVVideoCodecKey: AVVideoCodecType.h264, AVVideoWidthKey: Int(size.width), AVVideoHeightKey: Int(size.height),
  AVVideoCompressionPropertiesKey: [AVVideoAverageBitRateKey: 3_500_000, AVVideoProfileLevelKey: AVVideoProfileLevelH264HighAutoLevel, AVVideoMaxKeyFrameIntervalKey: 48]])
input.expectsMediaDataInRealTime = false
let ad = AVAssetWriterInputPixelBufferAdaptor(assetWriterInput: input, sourcePixelBufferAttributes: nil)
w.add(input); w.shouldOptimizeForNetworkUse = true
w.startWriting(); w.startSession(atSourceTime: .zero)
let ts = CMTimeScale(600)
for (i, pb) in seq.enumerated() {
  while !input.isReadyForMoreMediaData { usleep(1000) }
  ad.append(pb, withPresentationTime: CMTime(value: CMTimeValue(Double(i) * 600.0 / Double(fps)), timescale: ts))
}
input.markAsFinished()
let sem = DispatchSemaphore(value: 0)
w.finishWriting { sem.signal() }; sem.wait()
print("written", seq.count, "frames", w.status.rawValue, w.error as Any)
