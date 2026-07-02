import { useNavigate } from "react-router-dom";
import { getTimesheetWeekRoute } from "../../constants/routes";
import { TIMESHEET_STATUS } from "../../constants/status";

const ACTION_LINK_CLASS =
  "text-primary-600 font-medium cursor-pointer hover:text-primary-800 bg-transparent border-0 p-0 text-sm transition";

const ActionButtons = ({ row, onUpdate, onCreate }) => {
  const navigate = useNavigate();

  if (row.status === TIMESHEET_STATUS.COMPLETED) {
    return (
      <button
        type="button"
        className={ACTION_LINK_CLASS}
        onClick={() => navigate(getTimesheetWeekRoute(row.weekNumber))}
      >
        View
      </button>
    );
  }

  if (row.status === TIMESHEET_STATUS.INCOMPLETE) {
    return (
      <button
        type="button"
        className={ACTION_LINK_CLASS}
        onClick={() => onUpdate(row)}
      >
        Update
      </button>
    );
  }

  if (row.status === TIMESHEET_STATUS.MISSING) {
    return (
      <button
        type="button"
        className={ACTION_LINK_CLASS}
        onClick={() => onCreate(row)}
      >
        Create
      </button>
    );
  }

  return null;
};

export default ActionButtons;
