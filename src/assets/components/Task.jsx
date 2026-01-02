const Task = ({ task, index, onDelete }) => {
  return (
    <div className="task-row d-flex justify-content-between align-items-center">
      {task}{" "}
      <div className="task-delete" onClick={() => onDelete(index)}>
        X
      </div>
    </div>
  );
};
export default Task;
