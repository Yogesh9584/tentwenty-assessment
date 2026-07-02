import { Link, useNavigate, useParams } from "react-router-dom";
import { IoArrowBack } from "react-icons/io5";
import { ROUTES } from "../constants/routes";
import { getWeekDays, groupEntriesByDate } from "../utils/dateUtils";
import useWeekDetails from "../hooks/useWeekDetails";
import WeekHeader from "../components/week/WeekHeader";
import ProgressBar from "../components/week/ProgressBar";
import TaskGroup from "../components/week/TaskGroup";
import TimesheetModal from "../components/timesheet/TimesheetModal";
import ConfirmDialog from "../components/common/ConfirmDialog";
import Loader from "../components/common/Loader";
import EmptyState from "../components/common/EmptyState";

const WeekDetails = () => {
  const { week } = useParams();
  const navigate = useNavigate();

  const {
    timesheet,
    loading,
    error,
    modalOpen,
    modalMode,
    selectedEntry,
    defaultDate,
    confirmOpen,
    deleting,
    openCreateModal,
    openEditModal,
    closeModal,
    openDeleteConfirm,
    closeDeleteConfirm,
    handleDelete,
    handleModalSuccess,
  } = useWeekDetails(week);

  if (loading) {
    return <Loader message="Loading week details..." />;
  }

  if (error || !timesheet) {
    return (
      <EmptyState
        title="Week not found"
        description={error || "The requested timesheet week could not be found."}
        actionLabel="Back to Timesheets"
        onAction={() => navigate(ROUTES.TIMESHEETS)}
      />
    );
  }

  const weekDays = getWeekDays(timesheet.startDate, timesheet.endDate);
  const groupedEntries = groupEntriesByDate(timesheet.entries);
  const hasNoTasks = timesheet.entries.length === 0;

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm space-y-8">
      <Link
        to={ROUTES.TIMESHEETS}
        className="inline-flex items-center gap-1 text-sm text-text-secondary hover:text-primary-700 transition"
      >
        <IoArrowBack size={16} />
        Back to Timesheets
      </Link>

      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
        <WeekHeader
          startDate={timesheet.startDate}
          endDate={timesheet.endDate}
        />
        <ProgressBar totalHours={timesheet.totalHours} />
      </div>

      {hasNoTasks && (
        <div className="rounded-xl border border-border bg-surface-muted px-4 py-3">
          <p className="text-sm text-text-secondary">
            No tasks logged yet this week. Add a task to any day below.
          </p>
        </div>
      )}

      <div className="space-y-8">
        {weekDays.map((date) => (
          <TaskGroup
            key={date}
            date={date}
            tasks={groupedEntries[date] ?? []}
            onAddTask={openCreateModal}
            onEditTask={openEditModal}
            onDeleteTask={openDeleteConfirm}
          />
        ))}
      </div>

      <TimesheetModal
        isOpen={modalOpen}
        onClose={closeModal}
        mode={modalMode}
        timesheet={timesheet}
        entry={selectedEntry}
        defaultDate={defaultDate}
        onSuccess={handleModalSuccess}
      />

      <ConfirmDialog
        isOpen={confirmOpen}
        onClose={closeDeleteConfirm}
        onConfirm={handleDelete}
        title="Delete Task"
        message="Are you sure you want to delete this task?"
        confirmLabel="Delete"
        loading={deleting}
      />
    </div>
  );
};

export default WeekDetails;
