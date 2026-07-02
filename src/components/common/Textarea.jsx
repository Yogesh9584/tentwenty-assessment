const Textarea = ({
  label,
  error,
  rows = 4,
  className = "",
  ...props
}) => {
  return (
    <div className={`space-y-2 ${className}`}>
      {label && (
        <label className="text-sm font-medium text-text-primary">{label}</label>
      )}

      <textarea
        rows={rows}
        className={`w-full rounded-lg border py-2 px-4 outline-none transition resize-none
          ${error ? "border-danger-500 focus:border-danger-500" : "border-border focus:border-border-focus"}
        `}
        {...props}
      />

      {error && <p className="text-sm text-danger-600">{error}</p>}
    </div>
  );
};

export default Textarea;
