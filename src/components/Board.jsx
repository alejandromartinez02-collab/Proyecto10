import { useContext } from "react";
import { KanbanContext } from "../context/KanbanContext";
import Column from "./Column";
import NewTaskForm from "./NewTaskForm";
import SearchFilter from "./SearchFilter";
import "./Board.css"; // importo CSS

const Board = () => {
  const { tasks, search } = useContext(KanbanContext);

  const filterBySearch = (list) =>
    list.filter((t) => t.title.toLowerCase().includes(search));

  return (
    <div className="board-container">
      <h1 className="board-title">Kanban Board</h1>

      <SearchFilter />

      <div className="board-columns">
        <Column title="To Do" section="todo" items={filterBySearch(tasks.todo)} />
        <Column
          title="In Progress"
          section="inProgress"
          items={filterBySearch(tasks.inProgress)}
        />
        <Column title="Done" section="done" items={filterBySearch(tasks.done)} />
      </div>

      <NewTaskForm />
    </div>
  );
};

export default Board;
