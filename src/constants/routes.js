export const ROUTES = {
  LOGIN: "/",
  TIMESHEETS: "/timesheets",
  TIMESHEET_WEEK: "/timesheets/:week",
};

export const getTimesheetWeekRoute = (week) => `/timesheets/${week}`;
