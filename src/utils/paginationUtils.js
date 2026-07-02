/** Builds page numbers with ellipsis for pagination UI */
export const getPaginationRange = (currentPage, totalPages) => {
  if (totalPages <= 1) return [1];

  const delta = 2;
  const pages = [];
  const result = [];

  for (let i = 1; i <= totalPages; i += 1) {
    if (
      i === 1 ||
      i === totalPages ||
      (i >= currentPage - delta && i <= currentPage + delta)
    ) {
      pages.push(i);
    }
  }

  let previous = null;

  for (const page of pages) {
    if (previous !== null) {
      if (page - previous === 2) {
        result.push(previous + 1);
      } else if (page - previous !== 1) {
        result.push("...");
      }
    }
    result.push(page);
    previous = page;
  }

  return result;
};
