/** Formats an ISO date string for display */
export const formatDate = (dateString) => {
  const date = new Date(`${dateString}T00:00:00`);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

/** Formats a week date range for table display — e.g. "1–5 January, 2024" */
export const formatWeekRange = (startDate, endDate) => {
  const days = getWeekDays(startDate, endDate);
  const rangeStart = days[0] ?? startDate;
  const rangeEnd = days[days.length - 1] ?? endDate;

  const start = new Date(`${rangeStart}T00:00:00`);
  const end = new Date(`${rangeEnd}T00:00:00`);

  const startDay = start.getDate();
  const endDay = end.getDate();
  const month = end.toLocaleDateString("en-US", { month: "long" });
  const year = end.getFullYear();

  if (
    start.getMonth() === end.getMonth() &&
    start.getFullYear() === end.getFullYear()
  ) {
    return `${startDay}–${endDay} ${month}, ${year}`;
  }

  const startMonth = start.toLocaleDateString("en-US", { month: "long" });
  return `${startDay} ${startMonth}–${endDay} ${month}, ${year}`;
};

/** Formats week range for detail header — e.g. "21 - 25 January, 2024" */
export const formatWeekDetailRange = (startDate, endDate) => {
  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);

  const startDay = start.getDate();
  const endDay = end.getDate();
  const month = end.toLocaleDateString("en-US", { month: "long" });
  const year = end.getFullYear();

  if (start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear()) {
    return `${startDay} - ${endDay} ${month}, ${year}`;
  }

  const startMonth = start.toLocaleDateString("en-US", { month: "long" });
  return `${startDay} ${startMonth} - ${endDay} ${month}, ${year}`;
};

/** Formats a day heading — e.g. "Jan 21" */
export const formatDayHeading = (dateString) => {
  const date = new Date(`${dateString}T00:00:00`);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
};

/** Returns Mon–Fri dates within a week range as ISO strings */
export const getWeekDays = (startDate, endDate) => {
  const days = [];
  const current = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);

  const toISO = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  while (current <= end) {
    const dayOfWeek = current.getDay();
    if (dayOfWeek >= 1 && dayOfWeek <= 5) {
      days.push(toISO(current));
    }
    current.setDate(current.getDate() + 1);
  }

  return days;
};

/** Groups entries by date key, preserving insertion order */
export const groupEntriesByDate = (entries) => {
  return entries.reduce((groups, entry) => {
    const key = entry.date;
    if (!groups[key]) groups[key] = [];
    groups[key].push(entry);
    return groups;
  }, {});
};

/** Returns true if a timesheet falls within the selected date range filter */
export const isWithinDateRange = (endDate, rangeValue) => {
  if (rangeValue === "all") return true;

  const weeksMap = { "4weeks": 4, "8weeks": 8, "12weeks": 12 };
  const weeks = weeksMap[rangeValue];
  if (!weeks) return true;

  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - weeks * 7);

  return new Date(endDate) >= cutoff;
};
