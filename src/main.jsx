import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { ProcessBuilderProvider } from "./contexts/api/ProcessBuilderContext.jsx";
import { MotionTimerProvider } from "./contexts/api/MotionTimerContext.jsx";
import { ExecutiveDashboardProvider } from "./contexts/api/ExecutiveDashboardContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ProcessBuilderProvider>
      <MotionTimerProvider>
        <ExecutiveDashboardProvider>
          <App />
        </ExecutiveDashboardProvider>
      </MotionTimerProvider>
    </ProcessBuilderProvider>
  </StrictMode>
);
