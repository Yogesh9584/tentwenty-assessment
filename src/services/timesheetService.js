import * as timesheetApi from "../api/timesheetApi";

export const fetchTimesheets = (filters) =>
  timesheetApi.getTimesheets(filters);

export const fetchTimesheetByWeek = (week) =>
  timesheetApi.getTimesheetByWeek(week);

export const createEntry = (payload) =>
  timesheetApi.createTimesheetEntry(payload);

export const updateEntry = (id, payload) =>
  timesheetApi.updateTimesheetEntry(id, payload);

export const deleteEntry = (id) =>
  timesheetApi.deleteTimesheetEntry(id);

export const fetchProjects = () => timesheetApi.getProjects();

export const fetchWorkTypes = () => timesheetApi.getWorkTypes();
