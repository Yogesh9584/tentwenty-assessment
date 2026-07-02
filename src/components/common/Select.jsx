const Select = ({
  label,
  options = [],
  placeholder = "Select...",
  error,
  className = "",
  ...props
}) => {
  return (
    <div className={`space-y-2 ${className}`}>
      {label && (
        <label className="text-sm font-medium text-text-primary">{label}</label>
      )}

      <select
        className={`w-full rounded-lg border py-2 px-4 outline-none transition bg-surface text-text-primary
          ${error ? "border-danger-500" : "border-border focus:border-border-focus"}
        `}
        {...props}
      >
        {placeholder ? (
          <option value="" disabled>
            {placeholder}
          </option>
        ) : null}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      {error && <p className="text-sm text-danger-600">{error}</p>}
    </div>
  );
};

export default Select;
