import { IoChevronDown } from "react-icons/io5";
import { getPaginationRange } from "../../utils/paginationUtils";
import { ROWS_PER_PAGE_OPTIONS } from "../../constants/pagination";

const navButtonClass =
  "px-2 py-1 text-sm font-medium text-text-secondary hover:text-primary-700 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:text-text-secondary transition";

const pageButtonClass =
  "min-w-[32px] h-8 px-2 text-sm font-medium rounded-md transition";

const TimesheetTablePagination = ({
  rowsPerPage,
  rowCount,
  currentPage,
  onChangePage,
  onChangeRowsPerPage,
}) => {
  const totalPages = Math.max(Math.ceil(rowCount / rowsPerPage), 1);
  const pageRange = getPaginationRange(currentPage, totalPages);

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-4 py-3 border-t border-border bg-surface">
      <div className="relative w-full sm:w-auto">
        <select
          value={rowsPerPage}
          onChange={(e) => onChangeRowsPerPage(Number(e.target.value), currentPage)}
          className="appearance-none w-full sm:w-auto bg-gray-50 border border-border rounded-lg py-2 pl-3 pr-9 text-sm text-text-primary cursor-pointer outline-none focus:border-border-focus transition"
          aria-label="Rows per page"
        >
          {ROWS_PER_PAGE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option} per page
            </option>
          ))}
        </select>
        <IoChevronDown
          size={14}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none"
        />
      </div>

      <div className="flex items-center justify-end gap-1 flex-wrap">
        <button
          type="button"
          className={navButtonClass}
          onClick={() => onChangePage(currentPage - 1, rowCount)}
          disabled={currentPage <= 1}
        >
          Previous
        </button>

        {pageRange.map((page, index) =>
          page === "..." ? (
            <span
              key={`ellipsis-${index}`}
              className="px-1 text-sm text-text-muted select-none"
            >
              ...
            </span>
          ) : (
            <button
              key={page}
              type="button"
              className={`${pageButtonClass} ${
                page === currentPage
                  ? "bg-primary-100 text-primary-700"
                  : "text-text-secondary hover:text-primary-700 hover:bg-surface-muted"
              }`}
              onClick={() => onChangePage(page, rowCount)}
              aria-current={page === currentPage ? "page" : undefined}
            >
              {page}
            </button>
          )
        )}

        <button
          type="button"
          className={navButtonClass}
          onClick={() => onChangePage(currentPage + 1, rowCount)}
          disabled={currentPage >= totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default TimesheetTablePagination;
