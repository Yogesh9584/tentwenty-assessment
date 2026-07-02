import { delay } from "../utils/apiUtils";
import { timesheets as initialTimesheets } from "../mocks/timesheets";
import { timesheetEntries as initialEntries } from "../mocks/timesheetEntries";
import { projects } from "../mocks/projects";
import { workTypes } from "../mocks/workTypes";
import { calculateStatus } from "../utils/statusUtils";
import { isWithinDateRange } from "../utils/dateUtils";

/** In-memory store simulating a backend database */
let timesheetsStore = [...initialTimesheets];
let entriesStore = [...initialEntries];
let nextEntryId = Math.max(...initialEntries.map((e) => e.id), 0) + 1;

const getTotalHours = (timesheetId) =>
  entriesStore
    .filter((entry) => entry.timesheetId === timesheetId)
    .reduce((sum, entry) => sum + entry.hours, 0);

const enrichTimesheet = (timesheet) => {
  const totalHours = getTotalHours(timesheet.id);
  return {
    ...timesheet,
    totalHours,
    status: calculateStatus(totalHours),
  };
};

const enrichEntry = (entry) => {
  const project = projects.find((p) => p.id === entry.projectId);
  const workType = workTypes.find((w) => w.id === entry.workTypeId);
  const timesheet = timesheetsStore.find((ts) => ts.id === entry.timesheetId);

  return {
    ...entry,
    weekId: entry.timesheetId,
    weekNumber: timesheet?.weekNumber,
    projectName: project?.name ?? "Unknown",
    workType: workType?.name ?? "Unknown",
    workTypeName: workType?.name ?? "Unknown",
  };
};

const resolveEntryDate = (timesheetId, date) => {
  if (date) return date;

  const timesheet = timesheetsStore.find((ts) => ts.id === Number(timesheetId));
  return timesheet?.startDate ?? new Date().toISOString().slice(0, 10);
};

/** GET /timesheets */
export const getTimesheets = async (filters = {}) => {
  await delay(800);

  const { dateRange = "all", status = "all" } = filters;

  let result = timesheetsStore
    .map(enrichTimesheet)
    .filter((ts) => isWithinDateRange(ts.endDate, dateRange))
    .filter((ts) => status === "all" || ts.status === status);

  return { success: true, data: result };
};

/** GET /timesheets/:week */
export const getTimesheetByWeek = async (weekNumber) => {
  await delay(600);

  const timesheet = timesheetsStore.find(
    (ts) => ts.weekNumber === Number(weekNumber)
  );

  if (!timesheet) {
    throw new Error(`Timesheet for week ${weekNumber} not found`);
  }

  const enriched = enrichTimesheet(timesheet);
  const entries = entriesStore
    .filter((entry) => entry.timesheetId === timesheet.id)
    .map(enrichEntry)
    .sort((a, b) => a.date.localeCompare(b.date));

  return {
    success: true,
    data: { ...enriched, entries },
  };
};

/** POST /timesheet */
export const createTimesheetEntry = async (payload) => {
  await delay(500);

  const { timesheetId, projectId, workTypeId, description, hours, date } =
    payload;

  if (!timesheetId || !projectId || !workTypeId) {
    throw new Error("Project and work type are required");
  }

  if (!description?.trim()) {
    throw new Error("Task description is required");
  }

  const newEntry = {
    id: nextEntryId++,
    timesheetId: Number(timesheetId),
    date: resolveEntryDate(timesheetId, date),
    projectId: Number(projectId),
    workTypeId: Number(workTypeId),
    description: description.trim(),
    hours: Number(hours) || 0,
  };

  entriesStore.push(newEntry);

  return { success: true, data: enrichEntry(newEntry) };
};

/** PUT /timesheet/:id */
export const updateTimesheetEntry = async (id, payload) => {
  await delay(500);

  const index = entriesStore.findIndex((entry) => entry.id === Number(id));

  if (index === -1) {
    throw new Error("Timesheet entry not found");
  }

  const { projectId, workTypeId, description, hours, date } = payload;

  if (!description?.trim()) {
    throw new Error("Task description is required");
  }

  entriesStore[index] = {
    ...entriesStore[index],
    projectId: Number(projectId),
    workTypeId: Number(workTypeId),
    description: description.trim(),
    hours: Number(hours) || 0,
    ...(date ? { date } : {}),
  };

  return { success: true, data: enrichEntry(entriesStore[index]) };
};

/** DELETE /timesheet/:id */
export const deleteTimesheetEntry = async (id) => {
  await delay(400);

  const index = entriesStore.findIndex((entry) => entry.id === Number(id));

  if (index === -1) {
    throw new Error("Timesheet entry not found");
  }

  const [removed] = entriesStore.splice(index, 1);

  return { success: true, data: enrichEntry(removed) };
};

/** GET /projects */
export const getProjects = async () => {
  await delay(300);
  return { success: true, data: projects };
};

/** GET /work-types */
export const getWorkTypes = async () => {
  await delay(300);
  return { success: true, data: workTypes };
};
