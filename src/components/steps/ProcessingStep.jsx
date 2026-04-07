import { useEffect, useRef } from 'react';
import { ProgressBar } from '../ui/ProgressBar';
import { useAnalysisState } from '../../context/AnalysisContext';
import { useAnalysis } from '../../hooks/useAnalysis';

export function ProcessingStep() {
  const state = useAnalysisState();
  const { run, masterProgress, playerProgress, isMasterExtracting, isPlayerExtracting } = useAnalysis();
  const hasStarted = useRef(false);

  useEffect(() => {
    if (hasStarted.current) return;
    if (!state.masterVideo?.file || !state.playerVideo?.file) return;
    hasStarted.current = true;
    run(state.masterVideo.file, state.playerVideo.file);
  }, [state.masterVideo, state.playerVideo, run]);

  const { processingStatus, error } = state;

  if (error) {
    return (
      <div className="flex flex-col items-center gap-6 py-16">
        <div className="w-16 h-16 rounded-full bg-danger/20 flex items-center justify-center">
          <svg className="w-8 h-8 text-danger" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>
        <div className="text-center space-y-2">
          <h3 className="text-xl font-bold text-text-primary">Analysis Failed</h3>
          <p className="text-text-secondary max-w-md">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-8 py-16 max-w-md mx-auto">
      {/* Animated icon */}
      <div className="relative">
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center animate-pulse-glow">
          <svg
            className="w-10 h-10 text-primary"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5"
            />
          </svg>
        </div>
      </div>

      <div className="text-center space-y-2">
        <h3 className="text-xl font-bold text-text-primary">
          {processingStatus.message || 'Preparing...'}
        </h3>
        <p className="text-sm text-text-muted">
          This may take a moment depending on video length
        </p>
      </div>

      <div className="w-full space-y-4">
        {processingStatus.stage === 'loading-model' && (
          <ProgressBar percent={0} label="Loading AI Model" animated />
        )}

        {(processingStatus.stage === 'extracting-master' || isMasterExtracting) && (
          <ProgressBar
            percent={masterProgress.percent}
            label={`Analyzing Master Video (${masterProgress.current}/${masterProgress.total} frames)`}
            animated
          />
        )}

        {(processingStatus.stage === 'extracting-player' || isPlayerExtracting) && (
          <ProgressBar
            percent={playerProgress.percent}
            label={`Analyzing Player Video (${playerProgress.current}/${playerProgress.total} frames)`}
            animated
          />
        )}

        {processingStatus.stage === 'analyzing' && (
          <ProgressBar
            percent={processingStatus.progress}
            label="Computing Analysis"
            animated
          />
        )}
      </div>
    </div>
  );
}
