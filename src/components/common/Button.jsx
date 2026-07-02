const Button = ({
  children,
  type = "button",
  variant = "primary",
  size = "md",
  className = "",
  ...props
}) => {
  const baseStyles =
    "inline-flex items-center justify-center font-semibold transition rounded-lg disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary: "bg-primary-700 text-text-inverse hover:bg-primary-800",
    secondary:
      "bg-surface text-text-primary border border-border hover:bg-surface-muted",
    ghost: "bg-transparent text-primary-700 hover:bg-primary-50",
    danger: "bg-danger-600 text-text-inverse hover:bg-danger-700",
  };

  const sizes = {
    sm: "h-9 px-3 text-sm",
    md: "h-12 px-4 text-sm",
    lg: "h-12 px-6 text-base",
  };

  return (
    <button
      type={type}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
