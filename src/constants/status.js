export const TIMESHEET_STATUS = {
  COMPLETED: "Completed",
  INCOMPLETE: "Incomplete",
  MISSING: "Missing",
};

export const STATUS_FILTER_OPTIONS = [
  { value: "all", label: "Status" },
  { value: TIMESHEET_STATUS.COMPLETED, label: TIMESHEET_STATUS.COMPLETED },
  { value: TIMESHEET_STATUS.INCOMPLETE, label: TIMESHEET_STATUS.INCOMPLETE },
  { value: TIMESHEET_STATUS.MISSING, label: TIMESHEET_STATUS.MISSING },
];

export const STATUS_BADGE_STYLES = {
  [TIMESHEET_STATUS.COMPLETED]: "bg-green-100 text-green-800",
  [TIMESHEET_STATUS.INCOMPLETE]: "bg-yellow-100 text-yellow-800",
  [TIMESHEET_STATUS.MISSING]: "bg-pink-100 text-pink-800",
};
