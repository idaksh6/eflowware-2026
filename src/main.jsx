import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { ProcessBuilderProvider } from "./contexts/api/ProcessBuilderContext.jsx";


createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ProcessBuilderProvider>
      <App />
    </ProcessBuilderProvider>
  </StrictMode>
);
