import { useState, useCallback } from 'react';
import { extractPosesFromVideo } from '../utils/videoFrameExtractor';

export function usePoseExtraction() {
  const [progress, setProgress] = useState({ current: 0, total: 0, percent: 0 });
  const [isExtracting, setIsExtracting] = useState(false);

  const extract = useCallback(async (videoFile, landmarker) => {
    setIsExtracting(true);
    setProgress({ current: 0, total: 0, percent: 0 });
    try {
      const poses = await extractPosesFromVideo(videoFile, landmarker, (current, total) => {
        setProgress({
          current,
          total,
          percent: total > 0 ? Math.round((current / total) * 100) : 0,
        });
      });
      return poses;
    } finally {
      setIsExtracting(false);
    }
  }, []);

  return { extract, progress, isExtracting };
}
