import { useState, useEffect } from "react";
import { fetchTimesheets, fetchTimesheetByWeek } from "../services/timesheetService";
import TimesheetFilters from "../components/timesheet/TimesheetFilters";
import TimesheetTable from "../components/timesheet/TimesheetTable";
import TimesheetModal from "../components/timesheet/TimesheetModal";
import Loader from "../components/common/Loader";
import EmptyState from "../components/common/EmptyState";

const Timesheets = () => {
  const [timesheets, setTimesheets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [dateRange, setDateRange] = useState("all");
  const [status, setStatus] = useState("all");

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("create");
  const [selectedTimesheet, setSelectedTimesheet] = useState(null);
  const [selectedEntry, setSelectedEntry] = useState(null);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setLoading(true);
      setError("");

      try {
        const res = await fetchTimesheets({ dateRange, status });
        if (!cancelled) setTimesheets(res.data);
      } catch (err) {
        if (!cancelled) setError(err.message || "Failed to load timesheets");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();

    return () => {
      cancelled = true;
    };
  }, [dateRange, status]);

  const openCreateModal = (timesheet) => {
    setSelectedTimesheet(timesheet);
    setSelectedEntry(null);
    setModalMode("create");
    setModalOpen(true);
  };

  const openUpdateModal = async (timesheet) => {
    setSelectedTimesheet(timesheet);
    setModalMode("update");

    try {
      const res = await fetchTimesheetByWeek(timesheet.weekNumber);
      const entries = res.data.entries;

      if (entries.length === 0) {
        setSelectedEntry(null);
        setModalMode("create");
      } else {
        setSelectedEntry(entries[0]);
      }

      setModalOpen(true);
    } catch (err) {
      setError(err.message || "Failed to load timesheet entries");
    }
  };

  const refreshTimesheets = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await fetchTimesheets({ dateRange, status });
      setTimesheets(res.data);
    } catch (err) {
      setError(err.message || "Failed to load timesheets");
    } finally {
      setLoading(false);
    }
  };

  const handleModalSuccess = () => {
    refreshTimesheets();
  };

  if (loading && timesheets.length === 0) {
    return <Loader message="Loading timesheets..." />;
  }

  return (
    <>
    <div className="bg-white p-4 rounded-lg shadow-sm space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Timesheets</h1>
        <p className="mt-1 text-sm text-text-secondary">
          Track and manage your weekly time entries
        </p>
      </div>

      <TimesheetFilters
        dateRange={dateRange}
        status={status}
        onDateRangeChange={setDateRange}
        onStatusChange={setStatus}
      />

      {error && (
        <div className="text-sm text-danger-600 bg-danger-50 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {!loading && timesheets.length === 0 ? (
        <EmptyState
          title="No timesheets found"
          description="Try adjusting your filters or create a new entry."
        />
      ) : (
        <TimesheetTable
          data={timesheets}
          loading={loading}
          onUpdate={openUpdateModal}
          onCreate={openCreateModal}
        />
      )}

      <TimesheetModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        mode={modalMode}
        timesheet={selectedTimesheet}
        entry={selectedEntry}
        onSuccess={handleModalSuccess}
      />
    </div>

    <div className="bg-white p-4 rounded-lg mt-4 shadow-sm">
      <p className="mb-0">© 2026 Anysphere, Inc.</p>
    </div>
    </>
  );
};

export default Timesheets;
