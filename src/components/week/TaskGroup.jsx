import { formatDayHeading } from "../../utils/dateUtils";
import TaskCard from "./TaskCard";
import AddTaskButton from "./AddTaskButton";

const TaskGroup = ({ date, tasks, onAddTask, onEditTask, onDeleteTask }) => {
  return (
    <section className="space-y-3">
      <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wide">
        {formatDayHeading(date)}
      </h2>

      <div className="space-y-3">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onEdit={onEditTask}
            onDelete={onDeleteTask}
          />
        ))}
      </div>

      <AddTaskButton onClick={() => onAddTask(date)} />
    </section>
  );
};

export default TaskGroup;
