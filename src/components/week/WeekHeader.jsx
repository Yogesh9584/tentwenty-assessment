import { formatWeekDetailRange } from "../../utils/dateUtils";

const WeekHeader = ({ startDate, endDate }) => {
  return (
    <div>
      <h1 className="text-2xl sm:text-3xl font-bold text-text-primary">
        This week&apos;s timesheet
      </h1>
      <p className="mt-2 text-sm sm:text-base text-text-secondary">
        {formatWeekDetailRange(startDate, endDate)}
      </p>
    </div>
  );
};

export default WeekHeader;
