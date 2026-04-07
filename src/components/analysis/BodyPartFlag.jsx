import { getScoreLevel, SCORE_LEVEL_COLORS } from '../../constants/scoreThresholds';

export function BodyPartFlag({ score }) {
  const level = getScoreLevel(score);
  const color = SCORE_LEVEL_COLORS[level];

  const labels = {
    good: 'Good',
    warning: 'Needs Work',
    bad: 'Poor',
  };

  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold"
      style={{
        backgroundColor: `${color}20`,
        color: color,
      }}
    >
      <span
        className="w-2 h-2 rounded-full"
        style={{ backgroundColor: color }}
      />
      {labels[level]}
    </span>
  );
}
