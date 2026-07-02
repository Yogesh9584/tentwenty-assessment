import { IoRemove, IoAdd } from "react-icons/io5";

const MIN_HOURS = 0;
const MAX_HOURS = 24;

const HourCounter = ({ value, onChange, label = "Hours" }) => {
  const decrement = () => {
    if (value > MIN_HOURS) onChange(value - 1);
  };

  const increment = () => {
    if (value < MAX_HOURS) onChange(value + 1);
  };

  return (
    <div className="space-y-2">
      {label && (
        <label className="text-sm font-medium text-text-primary">{label}</label>
      )}

      <div className="flex items-center gap-4">
        <div className="inline-flex items-center rounded-lg border border-border">
        <button
          type="button"
          onClick={decrement}
          disabled={value <= MIN_HOURS}
          className="flex items-center justify-center w-10 h-10 rounded-lg border border-border
            text-text-primary bg-surface-muted transition disabled:opacity-40 disabled:cursor-not-allowed"
          aria-label="Decrease hours"
        >
          <IoRemove size={18} />
        </button>

        <span
          className="w-8 text-center text-xl font-semibold text-text-primary select-none"
          aria-live="polite"
        >
          {value}
        </span>

        <button
          type="button"
          onClick={increment}
          disabled={value >= MAX_HOURS}
          className="flex items-center justify-center w-10 h-10 rounded-lg border border-border
            text-text-primary bg-surface-muted transition disabled:opacity-40 disabled:cursor-not-allowed"
          aria-label="Increase hours"
        >
          <IoAdd size={18} />
        </button>
        </div>
      </div>
    </div>
  );
};

export default HourCounter;
