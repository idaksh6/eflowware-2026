import "./App.css";
import React, { useState } from "react";
import { BrowserRouter as Router, useLocation } from "react-router-dom";
import Sidebar from "./components/global/Sidebar";
import NonAuthenticatedHeader from "./components/global/NonAuthenticatedHeader";
import "./i18n";
import Body from "./components/global/Body";
import { PlanProvider } from "./contexts/PlanContext";

/* Routes where we show the public (non-authenticated) top header */
const PUBLIC_ROUTES = [
  "/",
  "/login",
  "/signup",
  "/signup-varify",
  "/signup-next",
  "/signup-form",
  "/project-setup",
  "/new-project",
  "/edit-project",
  "/enter-password",
  "/forgot-password",
  "/thank-you",
];

function AppLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const location = useLocation();

  const isPublicRoute = PUBLIC_ROUTES.some(
    (r) => location.pathname === r || location.pathname.startsWith(r + "/")
  );

  if (isPublicRoute) {
    /* Public pages — top header only, no sidebar */
    return (
      <div>
        <NonAuthenticatedHeader />
        <Body />
      </div>
    );
  }

  /* Authenticated pages — sidebar layout */
  return (
    <div className="app-layout">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed((v) => !v)}
      />
      <main className="app-main-content">
        <Body />
      </main>
    </div>
  );
}

function App() {
  return (
    <PlanProvider>
      <Router>
        <AppLayout />
      </Router>
    </PlanProvider>
  );
}

export default App;
