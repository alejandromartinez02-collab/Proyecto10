import { useEffect, useState } from "react";
import { KanbanContext } from "./KanbanContext";

const KanbanProvider = ({ children }) => {


  const [tasks, setTasks] = useState(null);



  const [search, setSearch] = useState("");


  useEffect(() => {

    const saved = localStorage.getItem("kanban-data");

    if (saved) {

      const parsed = JSON.parse(saved);


      setTasks(parsed);
      return;
    }


    fetch("https://dummyjson.com/todos?limit=20")
      .then(res => res.json())
      .then(data => {
        const newState = {
          todo: [],
          inProgress: [],
          done: []
        };

        data.todos.forEach(t => {
          const task = {
            id: t.id,
            title: t.todo,
            description: "Sin descripción"
          };

          if (t.completed) newState.done.push(task);
          else newState.todo.push(task);
        });


        setTasks(newState);
      });
  }, []);

  useEffect(() => {
    if (!tasks) return;

    localStorage.setItem("kanban-data", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (title, description) => {
    const newTask = {
      id: Date.now(),
      title,
      description
    };

    setTasks(prev => ({
      ...prev,
      todo: [...prev.todo, newTask]
    }));
  };

  const moveTask = (task, from, to) => {
    setTasks(prev => ({
      ...prev,
      [from]: prev[from].filter(t => t.id !== task.id),
      [to]: [...prev[to], task]
    }));
  };

  const editTask = (id, column, newTitle, newDescription) => {
    setTasks(prev => ({
      ...prev,
      [column]: prev[column].map(task =>
        task.id === id
          ? { ...task, title: newTitle, description: newDescription }
          : task
      )
    }));
  };


  if (!tasks) {
    return <div>Cargando...</div>;
  }

  return (
    <KanbanContext.Provider
      value={{
        tasks,
        addTask,
        moveTask,
        search,
        setSearch,
        editTask
      }}
    >
      {children}
    </KanbanContext.Provider>
  );
};

export default KanbanProvider;
