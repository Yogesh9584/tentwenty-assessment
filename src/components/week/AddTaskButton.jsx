const AddTaskButton = ({ onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full py-3 rounded-xl border border-dashed border-primary-300 bg-primary-50 text-primary-700
        text-sm font-medium text-center transition hover:bg-primary-100 hover:border-primary-400"
    >
      + Add new task
    </button>
  );
};

export default AddTaskButton;
