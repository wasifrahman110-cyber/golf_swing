// Global counter ensuring timestamps are strictly monotonically increasing
// across multiple calls to detectForVideo on the same PoseLandmarker instance.
let globalTimestampMs = 1;

export async function extractPosesFromVideo(videoFile, landmarker, onProgress) {
  const video = document.createElement('video');
  video.src = URL.createObjectURL(videoFile);
  video.muted = true;
  video.playsInline = true;
  video.preload = 'auto';

  await new Promise((resolve, reject) => {
    video.onloadeddata = resolve;
    video.onerror = () => reject(new Error('Failed to load video'));
  });

  const duration = video.duration;
  const fps = 30;
  const frameInterval = 1 / fps;
  const totalFrames = Math.floor(duration * fps);
  const poses = [];

  for (let i = 0; i < totalFrames; i++) {
    const time = i * frameInterval;
    video.currentTime = time;

    await new Promise((resolve) => {
      video.onseeked = resolve;
    });

    if (i % 5 === 0) {
      await new Promise((resolve) => requestAnimationFrame(resolve));
      onProgress?.(i, totalFrames);
    }

    const result = landmarker.detectForVideo(video, globalTimestampMs);
    globalTimestampMs += Math.max(1, Math.round(frameInterval * 1000));

    if (result.landmarks.length > 0) {
      poses.push({
        frameIndex: i,
        timestamp: time,
        landmarks: result.landmarks[0],
        worldLandmarks: result.worldLandmarks[0],
      });
    }
  }

  URL.revokeObjectURL(video.src);
  onProgress?.(totalFrames, totalFrames);
  return poses;
}

export function resetTimestamp() {
  globalTimestampMs = 1;
}
