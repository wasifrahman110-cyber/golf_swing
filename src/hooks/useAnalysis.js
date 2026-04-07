import { useCallback } from 'react';
import { useMediaPipe } from './useMediaPipe';
import { usePoseExtraction } from './usePoseExtraction';
import { useAnalysisDispatch } from '../context/AnalysisContext';
import { detectSwingPhases } from '../utils/phaseDetection';
import { alignByPhase } from '../utils/temporalAlignment';
import { comparePoses } from '../utils/comparison';
import { computeScores } from '../utils/scoring';
import { resetTimestamp } from '../utils/videoFrameExtractor';

export function useAnalysis() {
  const dispatch = useAnalysisDispatch();
  const { initialize } = useMediaPipe();
  const masterExtraction = usePoseExtraction();
  const playerExtraction = usePoseExtraction();

  const run = useCallback(
    async (masterFile, playerFile) => {
      try {
        // Stage 1: Load model
        dispatch({
          type: 'UPDATE_PROCESSING',
          payload: { stage: 'loading-model', progress: 0, message: 'Loading AI Model...' },
        });
        const landmarker = await initialize();

        // Reset timestamp counter so MediaPipe gets fresh monotonic timestamps
        resetTimestamp();

        // Stage 2: Extract master poses
        dispatch({
          type: 'UPDATE_PROCESSING',
          payload: { stage: 'extracting-master', progress: 0, message: 'Analyzing Master Video...' },
        });
        const masterPoses = await masterExtraction.extract(masterFile, landmarker);
        dispatch({ type: 'SET_MASTER_POSES', poses: masterPoses });

        // Stage 3: Extract player poses
        dispatch({
          type: 'UPDATE_PROCESSING',
          payload: { stage: 'extracting-player', progress: 0, message: 'Analyzing Player Video...' },
        });
        const playerPoses = await playerExtraction.extract(playerFile, landmarker);
        dispatch({ type: 'SET_PLAYER_POSES', poses: playerPoses });

        // Stage 4: Analyze
        dispatch({
          type: 'UPDATE_PROCESSING',
          payload: { stage: 'analyzing', progress: 50, message: 'Detecting Swing Phases...' },
        });

        const { phases: masterPhases } = detectSwingPhases(masterPoses);
        const { phases: playerPhases } = detectSwingPhases(playerPoses);
        dispatch({ type: 'SET_PHASES', masterPhases, playerPhases });

        dispatch({
          type: 'UPDATE_PROCESSING',
          payload: { stage: 'analyzing', progress: 70, message: 'Aligning Swings...' },
        });

        const alignment = alignByPhase(masterPhases, playerPhases, masterPoses, playerPoses);
        dispatch({ type: 'SET_ALIGNMENT', alignment });

        dispatch({
          type: 'UPDATE_PROCESSING',
          payload: { stage: 'analyzing', progress: 85, message: 'Comparing Postures...' },
        });

        const comparison = comparePoses(alignment, masterPoses, playerPoses);
        dispatch({ type: 'SET_COMPARISON', comparison });

        dispatch({
          type: 'UPDATE_PROCESSING',
          payload: { stage: 'analyzing', progress: 95, message: 'Computing Scores...' },
        });

        const scores = computeScores(comparison);
        dispatch({ type: 'SET_SCORES', scores });

        dispatch({
          type: 'UPDATE_PROCESSING',
          payload: { stage: 'done', progress: 100, message: 'Analysis Complete!' },
        });
        dispatch({ type: 'SET_STEP', step: 'comparison' });
      } catch (err) {
        console.error('Analysis failed:', err);
        dispatch({ type: 'SET_ERROR', error: err.message || 'Analysis failed' });
      }
    },
    [dispatch, initialize, masterExtraction, playerExtraction]
  );

  return {
    run,
    masterProgress: masterExtraction.progress,
    playerProgress: playerExtraction.progress,
    isMasterExtracting: masterExtraction.isExtracting,
    isPlayerExtracting: playerExtraction.isExtracting,
  };
}
