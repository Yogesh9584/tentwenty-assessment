const Input = ({ label, type = "text", error, className = "", ...props }) => {
  return (
    <div className={`space-y-3 ${className}`}>
      {label && (
        <label className="text-sm font-medium text-text-primary">{label}</label>
      )}

      <input
        type={type}
        className={`w-full rounded-lg border py-2 px-4 outline-none transition
          ${error ? "border-danger-500 focus:border-danger-500" : "border-border focus:border-border-focus"}
        `}
        {...props}
      />

      {error && <p className="text-sm text-danger-600">{error}</p>}
    </div>
  );
};

export default Input;
