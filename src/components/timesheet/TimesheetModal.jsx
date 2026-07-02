import { useState, useEffect } from "react";
import Modal from "../common/Modal";
import Select from "../common/Select";
import Textarea from "../common/Textarea";
import HourCounter from "../common/HourCounter";
import Button from "../common/Button";
import {
  fetchProjects,
  fetchWorkTypes,
  createEntry,
  updateEntry,
} from "../../services/timesheetService";

const EMPTY_FORM = {
  projectId: "",
  workTypeId: "",
  description: "",
  hours: 0,
};

const getInitialForm = (mode, entry) => {
  if (mode === "update" && entry) {
    return {
      projectId: String(entry.projectId),
      workTypeId: String(entry.workTypeId),
      description: entry.description,
      hours: entry.hours,
    };
  }

  return EMPTY_FORM;
};

const TimesheetForm = ({ mode, timesheet, entry, defaultDate, onClose, onSuccess }) => {
  const [form, setForm] = useState(() => getInitialForm(mode, entry));
  const [projects, setProjects] = useState([]);
  const [workTypes, setWorkTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const loadOptions = async () => {
      try {
        const [projectsRes, workTypesRes] = await Promise.all([
          fetchProjects(),
          fetchWorkTypes(),
        ]);

        if (!cancelled) {
          setProjects(projectsRes.data);
          setWorkTypes(workTypesRes.data);
        }
      } catch {
        if (!cancelled) setError("Failed to load form options");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadOptions();

    return () => {
      cancelled = true;
    };
  }, []);

  const projectOptions = projects.map((p) => ({
    value: String(p.id),
    label: p.name,
  }));

  const workTypeOptions = workTypes.map((w) => ({
    value: String(w.id),
    label: w.name,
  }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.projectId || !form.workTypeId) {
      setError("Please select a project and work type");
      return;
    }

    if (!form.description.trim()) {
      setError("Task description is required");
      return;
    }

    setSubmitting(true);

    try {
      if (mode === "update" && entry) {
        await updateEntry(entry.id, {
          ...form,
          date: entry.date,
        });
      } else {
        await createEntry({
          ...form,
          timesheetId: timesheet.id,
          date: defaultDate ?? timesheet.startDate,
        });
      }

      onSuccess?.();
      onClose();
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <p className="text-sm text-text-secondary py-4">Loading options...</p>;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Select
        label="Select Project"
        options={projectOptions}
        value={form.projectId}
        onChange={(e) =>
          setForm((prev) => ({ ...prev, projectId: e.target.value }))
        }
        placeholder="Choose a project"
      />

      <Select
        label="Type of Work"
        options={workTypeOptions}
        value={form.workTypeId}
        onChange={(e) =>
          setForm((prev) => ({ ...prev, workTypeId: e.target.value }))
        }
        placeholder="Choose work type"
      />

      <Textarea
        label="Task Description"
        value={form.description}
        onChange={(e) =>
          setForm((prev) => ({ ...prev, description: e.target.value }))
        }
        placeholder="Describe the task you worked on..."
      />

      <HourCounter
        value={form.hours}
        onChange={(hours) => setForm((prev) => ({ ...prev, hours }))}
      />

      {error && (
        <p className="text-sm text-danger-600 bg-danger-50 px-3 py-2 rounded-lg">
          {error}
        </p>
      )}

      <div className="flex justify-end gap-3 pt-2">
        <Button
          type="button"
          variant="secondary"
          size="sm"
          className="w-auto"
          onClick={onClose}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          size="sm"
          className="w-auto"
          disabled={submitting}
        >
          {submitting ? "Saving..." : mode === "update" ? "Update" : "Create"}
        </Button>
      </div>
    </form>
  );
};

const TimesheetModal = ({
  isOpen,
  onClose,
  mode = "create",
  timesheet,
  entry = null,
  defaultDate = null,
  onSuccess,
}) => {
  const title =
    mode === "update"
      ? `Update Entry — Week ${timesheet?.weekNumber}`
      : `Create Entry — Week ${timesheet?.weekNumber}`;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      {isOpen && timesheet && (
        <TimesheetForm
          key={`${mode}-${entry?.id ?? defaultDate ?? "new"}`}
          mode={mode}
          timesheet={timesheet}
          entry={entry}
          defaultDate={defaultDate}
          onClose={onClose}
          onSuccess={onSuccess}
        />
      )}
    </Modal>
  );
};

export default TimesheetModal;
