import { useRef, useState, useEffect, useCallback, forwardRef, useImperativeHandle } from 'react';
import { SkeletonOverlay } from './SkeletonOverlay';

export const VideoPlayer = forwardRef(function VideoPlayer(
  { videoUrl, poses, flags, label, onTimeUpdate },
  ref
) {
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 640, height: 360 });
  const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });
  const [currentLandmarks, setCurrentLandmarks] = useState(null);
  const [currentTime, setCurrentTime] = useState(0);

  useImperativeHandle(ref, () => ({
    get video() { return videoRef.current; },
    seekTo(time) {
      if (videoRef.current) videoRef.current.currentTime = time;
    },
    play() { videoRef.current?.play(); },
    pause() { videoRef.current?.pause(); },
  }));

  const updateDimensions = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    setDimensions({
      width: video.videoWidth || 640,
      height: video.videoHeight || 360,
    });
  }, []);

  // Track container size via ResizeObserver for accurate skeleton alignment
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        setContainerSize({ width, height });
      }
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  const findNearestPose = useCallback(
    (time) => {
      if (!poses || poses.length === 0) return null;
      let nearest = poses[0];
      let minDiff = Math.abs(poses[0].timestamp - time);
      for (let i = 1; i < poses.length; i++) {
        const diff = Math.abs(poses[i].timestamp - time);
        if (diff < minDiff) {
          minDiff = diff;
          nearest = poses[i];
        }
      }
      return nearest;
    },
    [poses]
  );

  const handleTimeUpdate = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    const time = video.currentTime;
    setCurrentTime(time);
    onTimeUpdate?.(time);

    const pose = findNearestPose(time);
    if (pose) {
      setCurrentLandmarks(pose.landmarks);
    }
  }, [findNearestPose, onTimeUpdate]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.addEventListener('loadedmetadata', updateDimensions);
    video.addEventListener('timeupdate', handleTimeUpdate);

    return () => {
      video.removeEventListener('loadedmetadata', updateDimensions);
      video.removeEventListener('timeupdate', handleTimeUpdate);
    };
  }, [updateDimensions, handleTimeUpdate]);

  // For portrait videos, use a taller aspect ratio container
  const isPortrait = dimensions.height > dimensions.width;

  return (
    <div className="flex flex-col gap-2 flex-1">
      {label && (
        <span className="text-sm font-semibold text-text-secondary uppercase tracking-wider text-center">
          {label}
        </span>
      )}
      <div
        ref={containerRef}
        className={`video-container bg-black rounded-xl ${isPortrait ? 'aspect-[9/16] max-h-[70vh] mx-auto w-full' : 'aspect-video'}`}
      >
        <video
          ref={videoRef}
          src={videoUrl}
          muted
          playsInline
          className="w-full h-full object-contain"
        />
        {currentLandmarks && (
          <SkeletonOverlay
            landmarks={currentLandmarks}
            flags={flags}
            width={dimensions.width}
            height={dimensions.height}
            containerWidth={containerSize.width}
            containerHeight={containerSize.height}
          />
        )}
      </div>
    </div>
  );
});
