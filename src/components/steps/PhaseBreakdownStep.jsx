import { PhaseCard } from '../analysis/PhaseCard';
import { Button } from '../ui/Button';
import { useAnalysisState, useAnalysisDispatch } from '../../context/AnalysisContext';
import { PHASE_NAMES } from '../../constants/swingPhases';

export function PhaseBreakdownStep() {
  const dispatch = useAnalysisDispatch();
  const { scores, comparison } = useAnalysisState();

  if (!scores || !comparison) return null;

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-text-primary">
          Phase-by-Phase Breakdown
        </h2>
        <p className="text-text-secondary">
          Detailed analysis of each swing phase showing per-joint deviations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PHASE_NAMES.map((phase) => (
          <PhaseCard
            key={phase}
            phase={phase}
            comparison={comparison}
            phaseScore={scores.phaseScores[phase]}
          />
        ))}
      </div>

      <div className="flex justify-center gap-4 pt-4">
        <Button
          variant="secondary"
          onClick={() => dispatch({ type: 'SET_STEP', step: 'analysis' })}
        >
          Back to Analysis
        </Button>
        <Button
          variant="secondary"
          onClick={() => dispatch({ type: 'SET_STEP', step: 'comparison' })}
        >
          Back to Comparison
        </Button>
        <Button
          onClick={() => dispatch({ type: 'RESET' })}
        >
          Analyze New Swing
        </Button>
      </div>
    </div>
  );
}
