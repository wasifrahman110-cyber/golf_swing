import { PHASE_LABELS, PHASE_COLORS } from '../../constants/swingPhases';

export function PlaybackControls({
  isPlaying,
  onPlayPause,
  currentTime,
  duration,
  onSeek,
  playbackRate,
  onRateChange,
  phases,
  onStepFrame,
}) {
  const percent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="bg-surface-light border border-border rounded-xl p-4 space-y-3">
      {/* Scrub bar with phase bands */}
      <div className="relative">
        <div className="w-full h-2 bg-surface-lighter rounded-full overflow-hidden relative cursor-pointer"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width;
            onSeek?.(x * duration);
          }}
        >
          {/* Phase bands */}
          {phases && duration > 0 && Object.entries(phases).map(([phase, range]) => {
            const startPct = (range.startTime / duration) * 100;
            const widthPct = ((range.endTime - range.startTime) / duration) * 100;
            return (
              <div
                key={phase}
                className="absolute top-0 h-full opacity-30"
                style={{
                  left: `${startPct}%`,
                  width: `${widthPct}%`,
                  backgroundColor: PHASE_COLORS[phase],
                }}
                title={PHASE_LABELS[phase]}
              />
            );
          })}
          {/* Progress */}
          <div
            className="absolute top-0 h-full bg-primary rounded-full"
            style={{ width: `${percent}%` }}
          />
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-xs text-text-muted font-mono">
            {formatTime(currentTime)}
          </span>
          <span className="text-xs text-text-muted font-mono">
            {formatTime(duration)}
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* Step backward */}
          <button
            onClick={() => onStepFrame?.(-1)}
            className="p-2 rounded-lg hover:bg-surface-lighter text-text-secondary transition-colors"
            title="Previous frame"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12.066 11.2a1 1 0 000 1.6l5.334 4A1 1 0 0019 16V8a1 1 0 00-1.6-.8l-5.333 4zM4.066 11.2a1 1 0 000 1.6l5.334 4A1 1 0 0011 16V8a1 1 0 00-1.6-.8l-5.334 4z" />
            </svg>
          </button>

          {/* Play/Pause */}
          <button
            onClick={onPlayPause}
            className="p-3 rounded-full bg-primary hover:bg-primary-dark text-white transition-colors shadow-lg shadow-primary/20"
          >
            {isPlaying ? (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>

          {/* Step forward */}
          <button
            onClick={() => onStepFrame?.(1)}
            className="p-2 rounded-lg hover:bg-surface-lighter text-text-secondary transition-colors"
            title="Next frame"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M11.933 12.8a1 1 0 000-1.6L6.6 7.2A1 1 0 005 8v8a1 1 0 001.6.8l5.333-4zM19.933 12.8a1 1 0 000-1.6l-5.333-4A1 1 0 0013 8v8a1 1 0 001.6.8l5.333-4z" />
            </svg>
          </button>
        </div>

        {/* Speed */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-text-muted">Speed:</span>
          {[0.25, 0.5, 1].map((rate) => (
            <button
              key={rate}
              onClick={() => onRateChange?.(rate)}
              className={`px-2 py-1 text-xs rounded font-mono transition-colors ${
                playbackRate === rate
                  ? 'bg-primary text-white'
                  : 'bg-surface-lighter text-text-secondary hover:text-text-primary'
              }`}
            >
              {rate}x
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function formatTime(seconds) {
  if (!seconds || !isFinite(seconds)) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}
