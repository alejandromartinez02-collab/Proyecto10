// Importaciones básicas de React
import React from "react";
import ReactDOM from "react-dom/client";

// Importo App
import App from "./App";

// Importo el Provider
import KanbanProvider from "./context/KanbanProvider";

// Renderizo la aplicación envuelta en el Provider
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <KanbanProvider>
      <App />
    </KanbanProvider>
  </React.StrictMode>
);
