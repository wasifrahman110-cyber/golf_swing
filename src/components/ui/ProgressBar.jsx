export function ProgressBar({ percent, label, animated = false, className = '' }) {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-text-secondary">{label}</span>
          <span className="text-sm font-mono text-text-muted">{percent}%</span>
        </div>
      )}
      <div className="w-full h-3 bg-surface-lighter rounded-full overflow-hidden">
        <div
          className={`h-full bg-primary rounded-full transition-all duration-300 ease-out ${animated ? 'progress-bar-animated' : ''}`}
          style={{ width: `${Math.min(100, Math.max(0, percent))}%` }}
        />
      </div>
    </div>
  );
}
