import { useState, useEffect, useCallback } from "react";
import { fetchTimesheetByWeek, deleteEntry } from "../services/timesheetService";

const useWeekDetails = (week) => {
  const [timesheet, setTimesheet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("create");
  const [selectedEntry, setSelectedEntry] = useState(null);
  const [defaultDate, setDefaultDate] = useState(null);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [entryToDelete, setEntryToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadWeek = useCallback(async (showLoader = true) => {
    if (showLoader) setLoading(true);
    setError("");

    try {
      const res = await fetchTimesheetByWeek(week);
      setTimesheet(res.data);
    } catch (err) {
      setError(err.message || "Failed to load week details");
      setTimesheet(null);
    } finally {
      setLoading(false);
    }
  }, [week]);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setLoading(true);
      setError("");

      try {
        const res = await fetchTimesheetByWeek(week);
        if (!cancelled) setTimesheet(res.data);
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Failed to load week details");
          setTimesheet(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();

    return () => {
      cancelled = true;
    };
  }, [week]);

  const openCreateModal = (date) => {
    setSelectedEntry(null);
    setDefaultDate(date);
    setModalMode("create");
    setModalOpen(true);
  };

  const openEditModal = (entry) => {
    setSelectedEntry(entry);
    setDefaultDate(entry.date);
    setModalMode("update");
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedEntry(null);
    setDefaultDate(null);
  };

  const openDeleteConfirm = (entry) => {
    setEntryToDelete(entry);
    setConfirmOpen(true);
  };

  const closeDeleteConfirm = () => {
    setConfirmOpen(false);
    setEntryToDelete(null);
  };

  const handleDelete = async () => {
    if (!entryToDelete) return;

    setDeleting(true);

    try {
      await deleteEntry(entryToDelete.id);
      closeDeleteConfirm();
      await loadWeek(false);
    } catch (err) {
      setError(err.message || "Failed to delete task");
      closeDeleteConfirm();
    } finally {
      setDeleting(false);
    }
  };

  const handleModalSuccess = () => {
    loadWeek(false);
  };

  return {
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
  };
};

export default useWeekDetails;
