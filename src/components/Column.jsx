import Task from "./Task";
import "./Column.css";

const Column = ({ title, section, items }) => {
  return (
    <div className="column">
      <h2 className="column-title">{title}</h2>

      {items.map((task) => (
        <Task key={task.id} task={task} section={section} />
      ))}
    </div>
  );
};

export default Column;

