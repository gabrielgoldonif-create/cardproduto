

// ======== IMPORTAÇÕES ========
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";

// ======== RENDERIZAÇÃO RAIZ ========
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
