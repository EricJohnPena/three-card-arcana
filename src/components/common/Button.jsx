const variants = {
  primary: `
    border border-transparent
    bg-gold text-midnight
    enabled:hover:bg-gold/90
    enabled:hover:shadow-glow
  `,
  secondary: `
    border border-arcane-border
    bg-transparent text-moonlight
    enabled:hover:border-gold/50
    enabled:hover:bg-twilight
  `,
  ghost: `
    border border-transparent
    bg-transparent text-muted
    enabled:hover:text-gold
  `,
  danger: `
  border border-red-400/30
  bg-red-500/10 text-red-300
  enabled:hover:bg-red-500/20
`,
};

function Button({
  children,
  variant = "primary",
  className = "",
  type = "button",
  ...props
}) {
  const baseClasses = `
    inline-flex items-center justify-center gap-2
    rounded-lg px-6 py-3
    text-sm font-semibold
    transition duration-200
    motion-safe:enabled:active:scale-95
    disabled:opacity-40
    focus-visible:outline-2
    focus-visible:outline-offset-4
    focus-visible:outline-gold
    motion-reduce:transition-none
    motion-reduce:scale-100
  `;

  return (
    <button
      type={type}
      className={`
        ${baseClasses}
        ${variants[variant] ?? variants.primary}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
