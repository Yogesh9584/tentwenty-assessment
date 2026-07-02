import Select from "../common/Select";
import { DATE_RANGE_OPTIONS } from "../../constants/dateRanges";
import { STATUS_FILTER_OPTIONS } from "../../constants/status";

const TimesheetFilters = ({
  dateRange,
  status,
  onDateRangeChange,
  onStatusChange,
}) => {
  return (
    <div className="flex flex-wrap items-end gap-4">
      <Select
        options={DATE_RANGE_OPTIONS}
        value={dateRange}
        onChange={(e) => onDateRangeChange(e.target.value)}
        placeholder=""
        className="min-w-[180px]"
      />

      <Select
        options={STATUS_FILTER_OPTIONS}
        value={status}
        onChange={(e) => onStatusChange(e.target.value)}
        placeholder=""
        className="min-w-[180px]"
      />
    </div>
  );
};

export default TimesheetFilters;
