import { IoEllipsisVertical } from "react-icons/io5";
import Dropdown from "../common/Dropdown";
import ProjectBadge from "./ProjectBadge";

const TaskCard = ({ task, onEdit, onDelete }) => {
  const menuItems = [
    { label: "Edit", onClick: () => onEdit(task) },
    { label: "Delete", onClick: () => onDelete(task), danger: true },
  ];

  return (
    <div className="flex items-center gap-3 sm:gap-4 bg-surface border border-border rounded-xl px-4 py-4">
      <div className="flex-1 min-w-0">
        <p className="text-sm sm:text-base font-medium text-text-primary truncate">
          {task.description}
        </p>
      </div>

      <div className="flex items-center gap-3 sm:gap-4 shrink-0">
        <span className="text-sm font-semibold text-text-secondary whitespace-nowrap">
          {task.hours} hrs
        </span>

        <ProjectBadge name={task.projectName} />

        <Dropdown
          trigger={
            <button
              type="button"
              className="p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-muted transition"
              aria-label="Task options"
            >
              <IoEllipsisVertical size={18} />
            </button>
          }
          items={menuItems}
        />
      </div>
    </div>
  );
};

export default TaskCard;
