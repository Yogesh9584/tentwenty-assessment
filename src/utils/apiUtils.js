/** Simulates network latency for mock API calls */
export const delay = (ms = 600) =>
  new Promise((resolve) => setTimeout(resolve, ms));
