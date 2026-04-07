import { useRef, useEffect, useCallback } from 'react';
import { drawSkeleton } from '../../utils/drawSkeleton';

export function SkeletonOverlay({ landmarks, flags, width, height, containerWidth, containerHeight }) {
  const canvasRef = useRef(null);

  // Compute the fitted area of the video within the container (object-fit: contain)
  const fitRect = useCallback(() => {
    if (!containerWidth || !containerHeight || !width || !height) {
      return { offsetX: 0, offsetY: 0, drawWidth: width, drawHeight: height };
    }
    const videoAspect = width / height;
    const containerAspect = containerWidth / containerHeight;

    let drawWidth, drawHeight;
    if (videoAspect > containerAspect) {
      // Video is wider than container — fits width, letterboxed top/bottom
      drawWidth = containerWidth;
      drawHeight = containerWidth / videoAspect;
    } else {
      // Video is taller than container — fits height, pillarboxed left/right
      drawHeight = containerHeight;
      drawWidth = containerHeight * videoAspect;
    }
    const offsetX = (containerWidth - drawWidth) / 2;
    const offsetY = (containerHeight - drawHeight) / 2;
    return { offsetX, offsetY, drawWidth, drawHeight };
  }, [width, height, containerWidth, containerHeight]);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !landmarks) return;

    const cw = containerWidth || width;
    const ch = containerHeight || height;
    canvas.width = cw;
    canvas.height = ch;
    const ctx = canvas.getContext('2d');
    const { offsetX, offsetY, drawWidth, drawHeight } = fitRect();
    drawSkeleton(ctx, landmarks, drawWidth, drawHeight, flags, offsetX, offsetY);
  }, [landmarks, flags, width, height, containerWidth, containerHeight, fitRect]);

  useEffect(() => {
    draw();
  }, [draw]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute top-0 left-0 w-full h-full pointer-events-none"
    />
  );
}
