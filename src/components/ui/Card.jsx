export function Card({ children, className = '', ...props }) {
  return (
    <div
      className={`bg-surface-light border border-border rounded-xl p-6 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
