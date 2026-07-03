/**
 * ============================================================
 *  EFLOWWARE — PlanContext
 *  File: src/contexts/PlanContext.jsx
 * ============================================================
 *
 *  Provides the active plan + module-access state to the whole
 *  application via React Context.
 *
 *  DATA SOURCE
 *  -----------
 *  All plan data comes from planApi.js (currently a static mock).
 *  When the real API is ready, only planApi.js needs to change —
 *  this file stays exactly the same.
 *
 * ============================================================
 */

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import {
  fetchUserSubscription,
  fetchPlanAccess,
  activateSubscription,
} from "../services/planApi";

// ─────────────────────────────────────────────────────────────
//  Context
// ─────────────────────────────────────────────────────────────
const PlanContext = createContext(null);

// ─────────────────────────────────────────────────────────────
//  Provider
// ─────────────────────────────────────────────────────────────
export function PlanProvider({ children }) {
  /** The user's active plan ID  e.g. "basic" | "intermediate" | "premium" */
  const [plan, setPlan] = useState(
    () => localStorage.getItem("eflow_plan") || "basic"
  );

  /**
   * The list of module IDs allowed under the current plan.
   * Populated by the API on mount and whenever the plan changes.
   * Defaults to the safest set ("processes" only) while loading.
   */
  const [allowedModules, setAllowedModules] = useState(["processes"]);

  /** true while an API request is in flight */
  const [loading, setLoading] = useState(true);

  /** Error string if an API call fails */
  const [error, setError] = useState(null);

  // ── Load user subscription on mount ──────────────────────
  useEffect(() => {
    let cancelled = false;

    async function loadSubscription() {
      try {
        setLoading(true);
        setError(null);

        // 1. Fetch the user's active subscription from the API
        const subRes = await fetchUserSubscription();
        if (cancelled) return;

        if (subRes.success) {
          const serverPlanId = subRes.data.planId;

          // 2. Sync local state + localStorage with server value
          setPlan(serverPlanId);
          localStorage.setItem("eflow_plan", serverPlanId);

          // 3. Fetch the access matrix for that plan
          const accessRes = await fetchPlanAccess(serverPlanId);
          if (cancelled) return;

          if (accessRes.success) {
            setAllowedModules(accessRes.data.allowedModules);
          }
        }
      } catch (err) {
        if (!cancelled) {
          console.error("[PlanContext] Failed to load subscription:", err);
          setError(err.message || "Failed to load subscription");
          // Fall back to whatever is stored locally
          const fallback = localStorage.getItem("eflow_plan") || "basic";
          setPlan(fallback);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadSubscription();
    return () => { cancelled = true; };
  }, []);

  // ── Select / activate a new plan ─────────────────────────
  const selectPlan = useCallback(async (newPlanId) => {
    try {
      setLoading(true);
      setError(null);

      // 1. Call API to activate the new plan
      const res = await activateSubscription(newPlanId);

      if (res.success) {
        const activatedPlanId = res.data.planId;

        // 2. Fetch the new access matrix
        const accessRes = await fetchPlanAccess(activatedPlanId);

        // 3. Update local state + localStorage
        setPlan(activatedPlanId);
        localStorage.setItem("eflow_plan", activatedPlanId);

        if (accessRes.success) {
          setAllowedModules(accessRes.data.allowedModules);
        }
      } else {
        setError(res.error?.message || "Failed to activate plan");
      }
    } catch (err) {
      console.error("[PlanContext] Failed to activate plan:", err);
      setError(err.message || "Failed to activate plan");
    } finally {
      setLoading(false);
    }
  }, []);

  // ── Helper: can the current user access a given module? ──
  const canAccess = useCallback(
    (moduleId) => allowedModules.includes(moduleId),
    [allowedModules]
  );

  const value = {
    /** Current active plan ID */
    plan,
    /** Full list of allowed module IDs */
    allowedModules,
    /** True while subscription data is loading from the API */
    loading,
    /** Error message string, or null */
    error,
    /** Activate a new plan (calls the API) */
    selectPlan,
    /** Returns true if the given moduleId is accessible under the current plan */
    canAccess,
  };

  return <PlanContext.Provider value={value}>{children}</PlanContext.Provider>;
}

// ─────────────────────────────────────────────────────────────
//  Hook
// ─────────────────────────────────────────────────────────────
export function usePlan() {
  const ctx = useContext(PlanContext);
  if (!ctx) throw new Error("usePlan must be used inside <PlanProvider>");
  return ctx;
}
