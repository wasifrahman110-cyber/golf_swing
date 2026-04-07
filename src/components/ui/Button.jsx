export function Button({ children, onClick, disabled, variant = 'primary', className = '', ...props }) {
  const base = 'px-6 py-3 rounded-lg font-semibold text-sm transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';

  const variants = {
    primary: 'bg-primary hover:bg-primary-dark text-white shadow-lg shadow-primary/20',
    secondary: 'bg-surface-lighter hover:bg-surface-light text-text-primary border border-border',
    ghost: 'bg-transparent hover:bg-surface-light text-text-secondary',
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
