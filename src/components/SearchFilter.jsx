import { useState, useContext } from "react";
import { KanbanContext } from "../context/KanbanContext";
import "./SearchFilter.css"; // le asociamos su CSS externo

const SearchFilter = () => {
  // Estado interno para escribir sin filtrar
  const [localText, setLocalText] = useState("");

  // Estado global del filtro
  const { setSearch } = useContext(KanbanContext);

  // Cuando pulso la lupa aplico el filtro de verdad
  const handleSearch = () => {
    setSearch(localText.toLowerCase());
  };

  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Buscar tareas..."
        value={localText}
        onChange={(e) => setLocalText(e.target.value)}
        className="search-input"
      />

      <button onClick={handleSearch} className="search-btn">
        🔍
      </button>
    </div>
  );
};

export default SearchFilter;
