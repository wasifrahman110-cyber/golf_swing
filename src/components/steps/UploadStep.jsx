import { useState, useCallback } from 'react';
import { VideoUploader } from '../video/VideoUploader';
import { Button } from '../ui/Button';
import { useAnalysisDispatch } from '../../context/AnalysisContext';

export function UploadStep() {
  const dispatch = useAnalysisDispatch();
  const [masterFile, setMasterFile] = useState(null);
  const [masterUrl, setMasterUrl] = useState(null);
  const [playerFile, setPlayerFile] = useState(null);
  const [playerUrl, setPlayerUrl] = useState(null);

  const handleMasterSelect = useCallback((file, url) => {
    setMasterFile(file);
    setMasterUrl(url);
  }, []);

  const handlePlayerSelect = useCallback((file, url) => {
    setPlayerFile(file);
    setPlayerUrl(url);
  }, []);

  const handleAnalyze = useCallback(() => {
    if (!masterFile || !playerFile) return;
    dispatch({
      type: 'SET_VIDEOS',
      masterVideo: { file: masterFile, url: masterUrl },
      playerVideo: { file: playerFile, url: playerUrl },
    });
    dispatch({ type: 'SET_STEP', step: 'processing' });
  }, [dispatch, masterFile, masterUrl, playerFile, playerUrl]);

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-text-primary">
          Upload Golf Swing Videos
        </h2>
        <p className="text-text-secondary max-w-xl mx-auto">
          Upload a professional golfer's video as the master reference, then upload your swing
          for comparison. For best results, film from a similar angle.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-6 max-w-4xl mx-auto">
        <VideoUploader
          label="Master (Professional)"
          onVideoSelect={handleMasterSelect}
          videoFile={masterFile}
        />
        <VideoUploader
          label="Your Swing"
          onVideoSelect={handlePlayerSelect}
          videoFile={playerFile}
        />
      </div>

      <div className="flex justify-center">
        <Button
          onClick={handleAnalyze}
          disabled={!masterFile || !playerFile}
          className="px-10 py-4 text-base"
        >
          Analyze Swing
        </Button>
      </div>

      <div className="max-w-2xl mx-auto">
        <div className="bg-surface-light/50 border border-border rounded-lg p-4 space-y-2">
          <h4 className="text-sm font-semibold text-text-secondary">Tips for best results:</h4>
          <ul className="text-xs text-text-muted space-y-1 list-disc list-inside">
            <li>Use videos that contain a single, complete golf swing</li>
            <li>Film from a consistent angle (face-on or down-the-line)</li>
            <li>Ensure the full body is visible throughout the swing</li>
            <li>Keep videos under 10 seconds for faster processing</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
