import { Card } from '../ui/Card';
import { BodyPartFlag } from './BodyPartFlag';
import { getScoreLevel, SCORE_LEVEL_COLORS } from '../../constants/scoreThresholds';
import { JOINT_ANGLES } from '../../constants/jointDefinitions';

export function JointScoreCard({ jointName, score, comparison }) {
  const joint = JOINT_ANGLES[jointName];
  const level = getScoreLevel(score);
  const color = SCORE_LEVEL_COLORS[level];

  const avgDiff = comparison?.perJoint?.[jointName]?.avgDiff;
  const maxDiff = comparison?.perJoint?.[jointName]?.maxDiff;

  return (
    <Card className="!p-4 hover:border-primary/30 transition-colors">
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-sm font-semibold text-text-primary">
          {joint?.label || jointName}
        </h3>
        <BodyPartFlag score={score} />
      </div>

      <div className="flex items-end gap-2 mb-3">
        <span
          className="text-3xl font-bold font-mono"
          style={{ color }}
        >
          {score}
        </span>
        <span className="text-sm text-text-muted mb-1">/ 100</span>
      </div>

      {/* Score bar */}
      <div className="w-full h-2 bg-surface-lighter rounded-full overflow-hidden mb-3">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${score}%`, backgroundColor: color }}
        />
      </div>

      {avgDiff !== undefined && (
        <div className="space-y-1 text-xs text-text-muted">
          <div className="flex justify-between">
            <span>Avg deviation:</span>
            <span className="font-mono">{avgDiff.toFixed(1)}{joint?.type === 'vertex' || joint?.type === 'midpoint-vertical' || joint?.type === 'rotation-xz' ? '°' : ''}</span>
          </div>
          {maxDiff !== undefined && (
            <div className="flex justify-between">
              <span>Max deviation:</span>
              <span className="font-mono">{maxDiff.toFixed(1)}{joint?.type === 'vertex' || joint?.type === 'midpoint-vertical' || joint?.type === 'rotation-xz' ? '°' : ''}</span>
            </div>
          )}
        </div>
      )}
    </Card>
  );
}
