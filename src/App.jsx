import { AnalysisProvider, useAnalysisState, useAnalysisDispatch } from './context/AnalysisContext';
import { StepIndicator } from './components/ui/StepIndicator';
import { LandingPage } from './components/steps/LandingPage';
import { UploadStep } from './components/steps/UploadStep';
import { ProcessingStep } from './components/steps/ProcessingStep';
import { ComparisonStep } from './components/steps/ComparisonStep';
import { AnalysisStep } from './components/steps/AnalysisStep';
import { PhaseBreakdownStep } from './components/steps/PhaseBreakdownStep';

function AppContent() {
  const { step } = useAnalysisState();
  const dispatch = useAnalysisDispatch();

  if (step === 'landing') {
    return <LandingPage />;
  }

  return (
    <div className="min-h-screen bg-surface">
      {/* Header */}
      <header className="border-b border-border bg-surface-light/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => dispatch({ type: 'SET_STEP', step: 'landing' })}
          >
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h1 className="text-lg font-bold text-text-primary">
              SwingAI
            </h1>
          </div>
          <span className="text-xs text-text-muted">
            On-device AI analysis
          </span>
        </div>
      </header>

      {/* Step indicator */}
      <div className="max-w-7xl mx-auto px-4 pt-6">
        <StepIndicator currentStep={step} />
      </div>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 pb-12">
        {step === 'upload' && <UploadStep />}
        {step === 'processing' && <ProcessingStep />}
        {step === 'comparison' && <ComparisonStep />}
        {step === 'analysis' && <AnalysisStep />}
        {step === 'phases' && <PhaseBreakdownStep />}
      </main>
    </div>
  );
}

function App() {
  return (
    <AnalysisProvider>
      <AppContent />
    </AnalysisProvider>
  );
}

export default App;
