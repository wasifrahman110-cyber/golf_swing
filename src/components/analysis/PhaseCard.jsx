import { Card } from '../ui/Card';
import { PHASE_LABELS, PHASE_COLORS } from '../../constants/swingPhases';
import { JOINT_ANGLES } from '../../constants/jointDefinitions';
import { getScoreLevel, SCORE_LEVEL_COLORS } from '../../constants/scoreThresholds';
import { computeJointFrameScore } from '../../utils/scoring';

export function PhaseCard({ phase, comparison, phaseScore }) {
  const color = PHASE_COLORS[phase];
  const phaseData = comparison?.perPhase?.[phase];

  if (!phaseData) return null;

  const jointEntries = Object.entries(phaseData.jointDiffs || {})
    .map(([jointName, avgDiff]) => ({
      jointName,
      label: JOINT_ANGLES[jointName]?.label || jointName,
      avgDiff,
      score: computeJointFrameScore(avgDiff, jointName),
    }))
    .sort((a, b) => a.score - b.score);

  const level = getScoreLevel(phaseScore ?? 100);

  return (
    <Card className="!p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: color }}
          />
          <h3 className="text-lg font-semibold text-text-primary">
            {PHASE_LABELS[phase]}
          </h3>
        </div>
        <span
          className="text-2xl font-bold font-mono"
          style={{ color: SCORE_LEVEL_COLORS[level] }}
        >
          {phaseScore ?? '--'}
        </span>
      </div>

      <div className="space-y-2">
        {jointEntries.map(({ jointName, label, avgDiff, score }) => {
          const jLevel = getScoreLevel(score);
          const jColor = SCORE_LEVEL_COLORS[jLevel];
          const joint = JOINT_ANGLES[jointName];
          const isAngle = joint?.type === 'vertex' || joint?.type === 'midpoint-vertical' || joint?.type === 'rotation-xz';

          return (
            <div key={jointName} className="flex items-center gap-3">
              <div className="flex-1 flex items-center gap-2">
                <div
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ backgroundColor: jColor }}
                />
                <span className="text-sm text-text-secondary">{label}</span>
              </div>
              <span className="text-xs text-text-muted font-mono">
                {avgDiff.toFixed(1)}{isAngle ? '°' : ''} off
              </span>
              <span
                className="text-sm font-bold font-mono w-10 text-right"
                style={{ color: jColor }}
              >
                {score}
              </span>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
