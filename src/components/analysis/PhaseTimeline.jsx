import { PHASE_NAMES, PHASE_LABELS, PHASE_COLORS, PHASE_WEIGHTS } from '../../constants/swingPhases';
import { getScoreLevel, SCORE_LEVEL_COLORS } from '../../constants/scoreThresholds';

export function PhaseTimeline({ phaseScores }) {
  if (!phaseScores) return null;

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">
        Phase Scores
      </h3>

      {/* Stacked bar */}
      <div className="flex h-10 rounded-lg overflow-hidden">
        {PHASE_NAMES.map((phase) => {
          const score = phaseScores[phase] ?? 100;
          const weight = PHASE_WEIGHTS[phase] || 0.1;
          const level = getScoreLevel(score);
          const color = PHASE_COLORS[phase];

          return (
            <div
              key={phase}
              className="relative flex items-center justify-center group"
              style={{
                width: `${weight * 100}%`,
                backgroundColor: `${color}40`,
                borderRight: '1px solid rgba(0,0,0,0.2)',
              }}
              title={`${PHASE_LABELS[phase]}: ${score}/100`}
            >
              <span className="text-xs font-mono font-bold text-white drop-shadow">
                {score}
              </span>

              {/* Tooltip */}
              <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-surface border border-border rounded-lg px-3 py-2 text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                <span className="font-semibold" style={{ color }}>
                  {PHASE_LABELS[phase]}
                </span>
                <span className="text-text-muted ml-2">
                  Score: {score} ({Math.round(weight * 100)}% weight)
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-3">
        {PHASE_NAMES.map((phase) => (
          <div key={phase} className="flex items-center gap-1.5">
            <div
              className="w-3 h-3 rounded-sm"
              style={{ backgroundColor: PHASE_COLORS[phase] }}
            />
            <span className="text-xs text-text-muted">{PHASE_LABELS[phase]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
