import { SyncedPlayerPair } from '../video/SyncedPlayerPair';
import { Button } from '../ui/Button';
import { useAnalysisState, useAnalysisDispatch } from '../../context/AnalysisContext';

export function ComparisonStep() {
  const dispatch = useAnalysisDispatch();
  const { scores } = useAnalysisState();

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-text-primary">
          Side-by-Side Comparison
        </h2>
        <p className="text-text-secondary">
          Skeleton overlays show your posture alignment.
          <span className="text-success font-semibold"> Green</span> = good,
          <span className="text-warning font-semibold"> Yellow</span> = needs work,
          <span className="text-danger font-semibold"> Red</span> = significant deviation.
        </p>
      </div>

      <SyncedPlayerPair />

      {scores && (
        <div className="flex justify-center gap-4 pt-4">
          <Button
            onClick={() => dispatch({ type: 'SET_STEP', step: 'analysis' })}
          >
            View Detailed Analysis
          </Button>
          <Button
            variant="secondary"
            onClick={() => dispatch({ type: 'SET_STEP', step: 'phases' })}
          >
            Phase Breakdown
          </Button>
        </div>
      )}
    </div>
  );
}
