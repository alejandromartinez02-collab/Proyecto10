import { useContext, useState } from "react";
import { KanbanContext } from "../context/KanbanContext";
import "./Task.css";

const Task = ({ task, section }) => {
  const { moveTask, editTask } = useContext(KanbanContext);

  const [isEditing, setIsEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(task.title);
  const [newDescription, setNewDescription] = useState(task.description);

  const colorClass =
    section === "todo"
      ? "task-red"
      : section === "inProgress"
        ? "task-blue"
        : "task-green";

  const handleSave = () => {
    editTask(task.id, section, newTitle, newDescription);
    setIsEditing(false);
  };

  return (
    <div className={`task-card ${colorClass}`}>

      {/* MODO EDICIÓN */}
      {isEditing ? (
        <div className="task-edit">
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />

          <textarea
            value={newDescription}
            onChange={(e) => setNewDescription(e.target.value)}
          />

          <button onClick={handleSave}>Guardar</button>
          <button onClick={() => setIsEditing(false)}>Cancelar</button>
        </div>
      ) : (
        /* MODO NORMAL */
        <>
          <h3>{task.title}</h3>
          <p>{task.description}</p>

          <div className="task-buttons">
            {section !== "todo" && (
              <button onClick={() => moveTask(task, section, "todo")}>
                To Do
              </button>
            )}
            {section !== "inProgress" && (
              <button onClick={() => moveTask(task, section, "inProgress")}>
                In Progress
              </button>
            )}
            {section !== "done" && (
              <button onClick={() => moveTask(task, section, "done")}>
                Done
              </button>
            )}

            {/* BOTÓN DE EDITAR */}
            <button onClick={() => setIsEditing(true)}>Editar</button>
          </div>
        </>
      )}
    </div>
  );
};

export default Task;
