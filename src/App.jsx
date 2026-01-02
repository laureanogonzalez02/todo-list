import { useState } from "react";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Task from "./assets/components/Task.jsx";

function App() {
  const [input, setInput] = useState("");
  const [tasks, setTasks] = useState([]);

  const handleAddTask = (e) => {
    if (e.key === "Enter" && input.trim() !== "") {
      setTasks([...tasks, input.trim()]);
      setInput("");
    }
  };

  const handleDeleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  {
    tasks.length === 0 ? (
      <div className="task-row text-muted">No hay tareas, añadir tareas</div>
    ) : (
      tasks.map((t, i) => <Task key={i} task={t} />)
    );
  }

  return (
    <>
      <div className="container todo-box">
        <h1 className="todo-title">todos</h1>
        <div className="task-list mb-5">
          <input
            type="text"
            placeholder="Add Task"
            className="task-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleAddTask}
          />
          <div className="tasks-container">
            {tasks.length === 0 ? (
              <div className="task-row text-muted">
                No hay tareas, añadir tareas.
              </div>
            ) : (
              tasks.map((t, i) => (
                <Task key={i} task={t} index={i} onDelete={handleDeleteTask} />
              ))
            )}
          </div>
          <div className="task-footer">{tasks.length} item left</div>
        </div>
      </div>
    </>
  );
}

export default App;
