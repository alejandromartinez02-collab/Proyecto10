import { useContext } from "react";
import { KanbanContext } from "../context/KanbanContext";
import "./Task.css";

const Task = ({ task, section }) => {
  const { moveTask } = useContext(KanbanContext);

  const colorClass =
    section === "todo"
      ? "task-red"
      : section === "inProgress"
      ? "task-blue"
      : "task-green";

  return (
    <div className={`task-card ${colorClass}`}>
      <h3>{task.title}</h3>
      <p>{task.description}</p>

      <div className="task-buttons">
        {section !== "todo" && (
          <button onClick={() => moveTask(task, section, "todo")}>To Do</button>
        )}
        {section !== "inProgress" && (
          <button onClick={() => moveTask(task, section, "inProgress")}>
            In Progress
          </button>
        )}
        {section !== "done" && (
          <button onClick={() => moveTask(task, section, "done")}>Done</button>
        )}
      </div>
    </div>
  );
};

export default Task;

