import { ScoreGauge } from '../analysis/ScoreGauge';
import { JointScoreGrid } from '../analysis/JointScoreGrid';
import { PhaseTimeline } from '../analysis/PhaseTimeline';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { useAnalysisState, useAnalysisDispatch } from '../../context/AnalysisContext';
import { JOINT_ANGLES } from '../../constants/jointDefinitions';

export function AnalysisStep() {
  const dispatch = useAnalysisDispatch();
  const { scores, comparison } = useAnalysisState();

  if (!scores) return null;

  const flaggedBad = Object.entries(scores.flags)
    .filter(([, level]) => level === 'bad')
    .map(([name]) => JOINT_ANGLES[name]?.label || name);

  const flaggedWarning = Object.entries(scores.flags)
    .filter(([, level]) => level === 'warning')
    .map(([name]) => JOINT_ANGLES[name]?.label || name);

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-text-primary">
          Swing Analysis
        </h2>
      </div>

      {/* Top section: Overall score + summary */}
      <div className="flex flex-col lg:flex-row items-center gap-8 justify-center">
        <ScoreGauge score={scores.overall} size={220} />

        <Card className="max-w-md">
          <h3 className="text-lg font-semibold text-text-primary mb-3">Summary</h3>

          {flaggedBad.length > 0 && (
            <div className="mb-3">
              <p className="text-sm text-danger font-semibold mb-1">
                Needs significant improvement:
              </p>
              <p className="text-sm text-text-secondary">
                {flaggedBad.join(', ')}
              </p>
            </div>
          )}

          {flaggedWarning.length > 0 && (
            <div className="mb-3">
              <p className="text-sm text-warning font-semibold mb-1">
                Needs attention:
              </p>
              <p className="text-sm text-text-secondary">
                {flaggedWarning.join(', ')}
              </p>
            </div>
          )}

          {flaggedBad.length === 0 && flaggedWarning.length === 0 && (
            <p className="text-sm text-success">
              Great form! All body parts are well-aligned with the master swing.
            </p>
          )}
        </Card>
      </div>

      {/* Phase timeline */}
      <Card>
        <PhaseTimeline phaseScores={scores.phaseScores} />
      </Card>

      {/* Joint score grid */}
      <div>
        <h3 className="text-lg font-semibold text-text-primary mb-4">
          Body Part Scores
        </h3>
        <JointScoreGrid jointScores={scores.jointScores} comparison={comparison} />
      </div>

      {/* Navigation */}
      <div className="flex justify-center gap-4 pt-4">
        <Button
          variant="secondary"
          onClick={() => dispatch({ type: 'SET_STEP', step: 'comparison' })}
        >
          Back to Comparison
        </Button>
        <Button
          onClick={() => dispatch({ type: 'SET_STEP', step: 'phases' })}
        >
          Phase Breakdown
        </Button>
      </div>
    </div>
  );
}
