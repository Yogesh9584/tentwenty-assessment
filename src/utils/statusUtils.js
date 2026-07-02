import { REQUIRED_WEEKLY_HOURS } from "../constants/auth";
import { TIMESHEET_STATUS } from "../constants/status";

/** Derives timesheet status from total logged hours */
export const calculateStatus = (totalHours) => {
  if (!totalHours || totalHours === 0) {
    return TIMESHEET_STATUS.MISSING;
  }

  if (totalHours === REQUIRED_WEEKLY_HOURS) {
    return TIMESHEET_STATUS.COMPLETED;
  }

  return TIMESHEET_STATUS.INCOMPLETE;
};
