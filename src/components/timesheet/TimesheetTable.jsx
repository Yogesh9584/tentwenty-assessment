import DataTable from "react-data-table-component";
import { FaSort } from "react-icons/fa";
import StatusBadge from "../common/StatusBadge";
import ActionButtons from "./ActionButtons";
import TimesheetTablePagination from "./TimesheetTablePagination";
import { formatWeekRange } from "../../utils/dateUtils";
import { DEFAULT_ROWS_PER_PAGE } from "../../constants/pagination";

const customStyles = {
  table: {
    style: {
      backgroundColor: "var(--color-surface)",
    },
  },
  headRow: {
    style: {
      backgroundColor: "var(--color-surface-muted)",
      borderBottom: "1px solid var(--color-border)",
      minHeight: "48px",
    },
  },
  headCells: {
    style: {
      fontSize: "0.875rem",
      fontWeight: 600,
      color: "var(--color-text-secondary)",
      paddingLeft: "16px",
      paddingRight: "16px",
    },
  },
  rows: {
    style: {
      fontSize: "0.875rem",
      color: "var(--color-text-primary)",
      minHeight: "56px",
      borderBottom: "1px solid var(--color-border)",
      "&:hover": {
        backgroundColor: "var(--color-surface-muted)",
      },
    },
  },
  cells: {
    style: {
      paddingLeft: "16px",
      paddingRight: "16px",
    },
  },
  pagination: {
    style: {
      borderTop: "none",
      backgroundColor: "transparent",
      minHeight: "0",
      padding: "0",
    },
  },
};

const TimesheetTable = ({ data, onUpdate, onCreate, loading }) => {
  const columns = [
    {
      name: "Week #",
      selector: (row) => row.weekNumber,
      sortable: false,
      width: "100px",
      cell: (row) => (
          <span className="font-medium">{row.weekNumber}</span>
      ),
    },
    {
      name: "Date",
      selector: (row) => row.startDate,
      sortable: true,
      sortFunction: (a, b) =>
        new Date(a.startDate) - new Date(b.startDate),
      cell: (row) => formatWeekRange(row.startDate, row.endDate),
    },
    {
      name: "Status",
      selector: (row) => row.status,
      sortable: true,
      sortFunction: (a, b) => a.status.localeCompare(b.status),
      cell: (row) => <StatusBadge status={row.status} />,
    },
    {
      name: "Action",
      cell: (row) => (
        <ActionButtons row={row} onUpdate={onUpdate} onCreate={onCreate} />
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
      width: "100px",
    },
  ];

  return (
    <div className="bg-surface rounded-xl border border-border shadow-sm overflow-hidden">
      <DataTable
        columns={columns}
        data={data}
        progressPending={loading}
        progressComponent={
          <div className="py-12 text-center text-text-secondary text-sm">
            Loading timesheets...
          </div>
        }
        noDataComponent={
          <div className="py-12 text-center text-text-secondary text-sm">
            No timesheets match your filters.
          </div>
        }
        pagination
        paginationServer={false}
        paginationPerPage={DEFAULT_ROWS_PER_PAGE}
        paginationComponent={TimesheetTablePagination}
        sortIcon={<FaSort />}
        customStyles={customStyles}
        highlightOnHover
        responsive
      />
    </div>
  );
};

export default TimesheetTable;
