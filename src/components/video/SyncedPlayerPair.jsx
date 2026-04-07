import { useRef, useMemo } from 'react';
import { VideoPlayer } from './VideoPlayer';
import { PlaybackControls } from './PlaybackControls';
import { useVideoSync } from '../../hooks/useVideoSync';
import { useAnalysisState } from '../../context/AnalysisContext';
import { PHASE_NAMES } from '../../constants/swingPhases';

export function SyncedPlayerPair() {
  const masterRef = useRef(null);
  const playerRef = useRef(null);
  const state = useAnalysisState();

  const {
    masterVideo, playerVideo, masterPoses, playerPoses,
    alignment, masterPhases, scores,
  } = state;

  const {
    isPlaying, currentMasterTime, playbackRate,
    togglePlayPause, seekTo, stepFrame, changeRate,
  } = useVideoSync(masterRef, playerRef, alignment, masterPoses, playerPoses);

  const masterDuration = masterPoses?.length > 0
    ? masterPoses[masterPoses.length - 1].timestamp
    : 0;

  const phaseTimeRanges = useMemo(() => {
    if (!masterPhases || !masterPoses) return null;
    const ranges = {};
    for (const phase of PHASE_NAMES) {
      const p = masterPhases[phase];
      if (!p) continue;
      ranges[phase] = {
        startTime: masterPoses[p.start]?.timestamp || 0,
        endTime: masterPoses[Math.min(p.end, masterPoses.length - 1)]?.timestamp || 0,
      };
    }
    return ranges;
  }, [masterPhases, masterPoses]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <VideoPlayer
          ref={masterRef}
          videoUrl={masterVideo?.url}
          poses={masterPoses}
          flags={{}}
          label="Master (Professional)"
        />
        <VideoPlayer
          ref={playerRef}
          videoUrl={playerVideo?.url}
          poses={playerPoses}
          flags={scores?.flags || {}}
          label="Your Swing"
        />
      </div>
      <PlaybackControls
        isPlaying={isPlaying}
        onPlayPause={togglePlayPause}
        currentTime={currentMasterTime}
        duration={masterDuration}
        onSeek={seekTo}
        playbackRate={playbackRate}
        onRateChange={changeRate}
        phases={phaseTimeRanges}
        onStepFrame={stepFrame}
      />
    </div>
  );
}
