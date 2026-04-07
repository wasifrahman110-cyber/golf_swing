import { useAnalysisDispatch } from '../../context/AnalysisContext';

const features = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0H3" />
      </svg>
    ),
    title: 'Side-by-Side Comparison',
    description: 'Upload your swing and a pro reference video. Watch them play in perfect sync with frame-accurate alignment.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 14.25v2.25m3-4.5v4.5m3-6.75v6.75m3-9v9M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z" />
      </svg>
    ),
    title: 'Joint Angle Scoring',
    description: 'AI measures 15+ joint angles per frame — hips, shoulders, knees, elbows — and scores your form against the reference.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5" />
      </svg>
    ),
    title: 'Phase Breakdown',
    description: 'Your swing is automatically segmented into Address, Takeaway, Backswing, Downswing, Impact, and Follow-through.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    title: '100% On-Device Privacy',
    description: 'All AI processing happens entirely in your browser using MediaPipe. Your videos never leave your device.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
      </svg>
    ),
    title: 'Skeleton Overlay',
    description: 'See a real-time pose skeleton drawn over both videos so you can instantly spot posture differences.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
      </svg>
    ),
    title: 'Overall Swing Score',
    description: 'Get a single composite score (0–100) summarising how closely your mechanics match the reference swing.',
  },
];

const steps = [
  { number: '01', label: 'Upload Videos', desc: 'Add your swing video and a reference pro swing.' },
  { number: '02', label: 'AI Processes', desc: 'MediaPipe extracts pose landmarks from every frame.' },
  { number: '03', label: 'Compare & Score', desc: 'Angles are aligned and scored phase by phase.' },
  { number: '04', label: 'Review Results', desc: 'Drill into joint scores, phases, and skeleton overlays.' },
];

export function LandingPage() {
  const dispatch = useAnalysisDispatch();

  return (
    <div className="min-h-screen bg-surface text-text-primary">
      {/* Nav */}
      <header className="border-b border-border bg-surface-light/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-lg font-bold">SwingAI</span>
          </div>
          <button
            onClick={() => dispatch({ type: 'SET_STEP', step: 'upload' })}
            className="px-4 py-2 bg-primary hover:bg-primary-dark text-white text-sm font-medium rounded-lg transition-colors"
          >
            Get Started
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 pt-20 pb-24 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-6">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
          </svg>
          On-device AI — no uploads, no subscriptions
        </div>

        <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
          Analyse your golf swing<br />
          <span className="text-primary">like a pro coach would</span>
        </h1>

        <p className="max-w-2xl mx-auto text-lg text-text-secondary mb-10 leading-relaxed">
          Upload your swing and a reference video. SwingAI's on-device AI extracts your pose,
          aligns both swings frame by frame, and scores every joint angle across all six phases —
          all inside your browser.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => dispatch({ type: 'SET_STEP', step: 'upload' })}
            className="px-8 py-3.5 bg-primary hover:bg-primary-dark text-white font-semibold rounded-xl transition-colors text-base"
          >
            Analyse My Swing
          </button>
          <a
            href="#how-it-works"
            className="px-8 py-3.5 bg-surface-light hover:bg-surface-lighter border border-border text-text-primary font-semibold rounded-xl transition-colors text-base"
          >
            See How It Works
          </a>
        </div>

        {/* Hero visual */}
        <div className="mt-16 relative max-w-4xl mx-auto">
          <div className="bg-surface-light border border-border rounded-2xl p-6 grid grid-cols-2 gap-4">
            {/* Mock video panels */}
            {['Reference Swing', 'Your Swing'].map((label, i) => (
              <div key={i} className="aspect-video bg-surface rounded-xl border border-border flex flex-col items-center justify-center gap-3 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
                <svg className="w-10 h-10 text-primary/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z" />
                </svg>
                <span className="text-sm text-text-muted font-medium">{label}</span>
                {/* Mock skeleton lines */}
                <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 200 120">
                  <line x1="100" y1="30" x2="100" y2="70" stroke="#16a34a" strokeWidth="2"/>
                  <line x1="100" y1="45" x2="75" y2="60" stroke="#16a34a" strokeWidth="2"/>
                  <line x1="100" y1="45" x2="125" y2="60" stroke="#16a34a" strokeWidth="2"/>
                  <line x1="100" y1="70" x2="85" y2="95" stroke="#16a34a" strokeWidth="2"/>
                  <line x1="100" y1="70" x2="115" y2="95" stroke="#16a34a" strokeWidth="2"/>
                  <circle cx="100" cy="24" r="8" stroke="#16a34a" strokeWidth="2" fill="none"/>
                </svg>
              </div>
            ))}
            {/* Score row */}
            <div className="col-span-2 flex items-center justify-between bg-surface rounded-xl border border-border px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-primary font-bold text-sm">87</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-text-primary">Overall Score</p>
                  <p className="text-xs text-text-muted">Great form — minor hip rotation drift</p>
                </div>
              </div>
              <div className="flex gap-2">
                {['Address', 'Backswing', 'Impact'].map((phase) => (
                  <span key={phase} className="px-2 py-1 bg-surface-lighter rounded-md text-xs text-text-secondary border border-border">{phase}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-surface-light/30 border-y border-border py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-3">Everything you need to improve</h2>
          <p className="text-center text-text-secondary mb-12 max-w-xl mx-auto">
            Professional-grade biomechanics analysis, powered entirely by your browser.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.title} className="bg-surface border border-border rounded-xl p-6 hover:border-primary/40 transition-colors">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-4">
                  {f.icon}
                </div>
                <h3 className="font-semibold text-text-primary mb-2">{f.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-center mb-3">How it works</h2>
        <p className="text-center text-text-secondary mb-14 max-w-xl mx-auto">
          From upload to actionable feedback in under two minutes.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <div key={s.number} className="relative flex flex-col">
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-6 left-[calc(100%-0px)] w-full h-px bg-border z-0" style={{ left: 'calc(100% + 12px)', width: 'calc(100% - 24px)' }} />
              )}
              <div className="bg-surface-light border border-border rounded-xl p-6 flex flex-col gap-3 z-10">
                <span className="text-3xl font-extrabold text-primary/30">{s.number}</span>
                <h3 className="font-semibold text-text-primary">{s.label}</h3>
                <p className="text-sm text-text-secondary">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-surface-light/30 border-t border-border py-20 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold mb-4">Ready to improve your swing?</h2>
          <p className="text-text-secondary mb-8">
            No account needed. No data leaves your device. Just upload two videos and get instant,
            coach-level analysis.
          </p>
          <button
            onClick={() => dispatch({ type: 'SET_STEP', step: 'upload' })}
            className="px-10 py-4 bg-primary hover:bg-primary-dark text-white font-semibold rounded-xl transition-colors text-base"
          >
            Start Free Analysis
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 text-center text-sm text-text-muted">
        <div className="flex items-center justify-center gap-2">
          <div className="w-5 h-5 bg-primary rounded flex items-center justify-center">
            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <span>SwingAI — On-device golf swing analysis</span>
        </div>
      </footer>
    </div>
  );
}
