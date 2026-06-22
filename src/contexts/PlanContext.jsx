import React, { createContext, useContext, useState } from "react";

/* ─────────────────────────────────────────────
   PLAN DEFINITIONS
   Each plan lists the sidebar group IDs that
   are ENABLED for that plan level.
───────────────────────────────────────────── */
export const PLAN_ACCESS = {
  basic: ["processes"],
  intermediate: ["processes", "settings", "transacted-volume"],
  premium: [
    "processes",
    "settings",
    "transacted-volume",
    "allocation-logic",
    "activity-costing",
    "project-costing",
    "analytics",
  ],
};

const PlanContext = createContext(null);

export function PlanProvider({ children }) {
  const [plan, setPlan] = useState(
    () => localStorage.getItem("eflow_plan") || "basic"
  );

  const selectPlan = (newPlan) => {
    setPlan(newPlan);
    localStorage.setItem("eflow_plan", newPlan);
  };

  const canAccess = (groupId) => {
    const allowed = PLAN_ACCESS[plan] ?? PLAN_ACCESS.basic;
    return allowed.includes(groupId);
  };

  return (
    <PlanContext.Provider value={{ plan, selectPlan, canAccess }}>
      {children}
    </PlanContext.Provider>
  );
}

export function usePlan() {
  const ctx = useContext(PlanContext);
  if (!ctx) throw new Error("usePlan must be used inside <PlanProvider>");
  return ctx;
}
