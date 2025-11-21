import { useState, useContext } from "react";
import { KanbanContext } from "../context/KanbanContext";
import "./NewTaskForm.css";

const NewTaskForm = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const { addTask } = useContext(KanbanContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    addTask(title, description);
    setTitle("");
    setDescription("");
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        className="task-input"
        type="text"
        placeholder="Título..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <textarea
        className="task-textarea"
        placeholder="Descripción..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />

      <button className="task-btn" type="submit">
        Añadir tarea
      </button>
    </form>
  );
};

export default NewTaskForm;
