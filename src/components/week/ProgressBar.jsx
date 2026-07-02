import { REQUIRED_WEEKLY_HOURS } from "../../constants/auth";

const ProgressBar = ({ totalHours, requiredHours = REQUIRED_WEEKLY_HOURS }) => {
  const percentage = Math.min(
    Math.round((totalHours / requiredHours) * 100),
    100
  );

  return (
    <div className="w-full sm:w-64 lg:w-72">
      <div className="flex items-baseline justify-between mb-2">
        <span className="text-lg font-bold text-text-primary">
          {totalHours}/{requiredHours} hrs
        </span>
        <span className="text-sm font-medium text-text-secondary">
          {percentage}%
        </span>
      </div>

      <div className="h-2.5 w-full rounded-full bg-primary-100 overflow-hidden">
        <div
          className="h-full rounded-full bg-primary-600 transition-all duration-300"
          style={{ width: `${percentage}%` }}
          role="progressbar"
          aria-valuenow={totalHours}
          aria-valuemin={0}
          aria-valuemax={requiredHours}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
