/**
 * ============================================================
 *  EFLOWWARE — Plan & Subscription API Service
 *  File: src/services/planApi.js
 * ============================================================
 *
 *  PURPOSE
 *  -------
 *  This is a STATIC MOCK of the real API that will be provided
 *  by the backend team. All functions return Promises so the
 *  call-sites are already written in async/await style.
 *
 *  WHEN THE REAL API IS READY
 *  --------------------------
 *  Replace each function body with the equivalent fetch() call.
 *  The function signatures, return shapes, and error handling
 *  contracts remain identical — no other files need to change.
 *
 *  BASE URL (set via .env)
 *  -----------------------
 *  VITE_API_BASE_URL=https://api.eflowware.com/v1
 *
 * ============================================================
 */

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "https://api.eflowware.com/v1";

/** Simulated network delay (ms) — remove when using real API */
const MOCK_DELAY = 400;

/** Helper: simulate async network latency */
function mockDelay(ms = MOCK_DELAY) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// ─────────────────────────────────────────────────────────────
//  STATIC MOCK DATA
//  (mirrors exactly what the real API should return)
// ─────────────────────────────────────────────────────────────

/**
 * Master list of plans.
 * Matches: GET /plans
 */
const MOCK_PLANS = [
  {
    id: "basic",
    name: "Basic",
    tagline: "Perfect for individuals getting started",
    price: 0,
    currency: "SGD",
    priceLabel: "Free",
    billingCycle: null,
    annualTotal: null,
    badge: null,
    ctaLabel: "Get Started Free",
    ctaSecondary: null,
    accentColor: "#0046AF",
    gradientFrom: "#0046AF",
    gradientTo: "#0B98D1",
    disabledNote: "Setting, Analytics & Costing modules are locked",
    features: [
      {
        heading: "Process Management",
        items: [
          "Up to 3 project creation",
          "Unlimited group & task input",
          "Basic process builder access",
          "Standard motion library (read-only)",
        ],
      },
      {
        heading: "What's Included",
        items: ["Process Builder", "Edit Process", "Step By Step view"],
      },
    ],
  },
  {
    id: "intermediate",
    name: "Intermediate",
    tagline: "For growing teams that need more tools",
    price: 7.99,
    currency: "SGD",
    priceLabel: "SGD 7.99",
    billingCycle: "monthly",
    annualTotal: 95.88,
    badge: "Most Popular",
    ctaLabel: "Start Free Trial",
    ctaSecondary: "or purchase now",
    accentColor: "#ED7D31",
    gradientFrom: "#ED7D31",
    gradientTo: "#F5A623",
    disabledNote: "Analytics, Allocation & Costing modules are locked",
    features: [
      {
        heading: "Everything in Basic, plus",
        items: [
          "Unlimited project creation",
          "Editable motion library with work details",
          "Resource Calculator & Motion Timer",
          "Transacted Volume tracking",
        ],
      },
      {
        heading: "Modules Unlocked",
        items: [
          "Setting (Motion Timer, Resource Calculator)",
          "Transacted Volume",
          "Process Builder · Edit Process · Step By Step",
        ],
      },
    ],
  },
  {
    id: "premium",
    name: "Premium",
    tagline: "Full power for enterprise operations",
    price: 14.99,
    currency: "SGD",
    priceLabel: "SGD 14.99",
    billingCycle: "monthly",
    annualTotal: 179.88,
    badge: "Full Access",
    ctaLabel: "Sign Up for Free",
    ctaSecondary: "or purchase now",
    accentColor: "#007837",
    gradientFrom: "#007837",
    gradientTo: "#00A44B",
    disabledNote: null,
    features: [
      {
        heading: "Everything in Intermediate, plus",
        items: [
          "Allocation Logic engine",
          "Activity Costing & Project Costing",
          "Executive Dashboard & Custom Reports",
          "Advanced Analytics & Export",
        ],
      },
      {
        heading: "All Modules Unlocked",
        items: [
          "All Process modules",
          "All Setting modules",
          "Transacted Volume · Allocation Logic",
          "Costing · Analytics & Reports",
        ],
      },
    ],
  },
];

/**
 * Access matrix: which sidebar group IDs are enabled per plan.
 * Matches: GET /plans/{planId}/access
 */
const MOCK_ACCESS_MATRIX = {
  basic: {
    planId: "basic",
    allowedModules: ["processes"],
  },
  intermediate: {
    planId: "intermediate",
    allowedModules: ["processes", "settings", "transacted-volume"],
  },
  premium: {
    planId: "premium",
    allowedModules: [
      "processes",
      "settings",
      "transacted-volume",
      "allocation-logic",
      "activity-costing",
      "project-costing",
      "analytics",
    ],
  },
};

/**
 * Mock active subscription for the currently logged-in user.
 * Matches: GET /users/me/subscription
 */
const MOCK_USER_SUBSCRIPTION = {
  userId: "usr_mock_001",
  planId: "basic",           // ← this drives the app; change to test different plans
  status: "active",          // active | trial | expired | cancelled
  trialEndsAt: null,
  renewsAt: "2026-07-22T00:00:00Z",
  createdAt: "2026-06-22T00:00:00Z",
};

// ─────────────────────────────────────────────────────────────
//  API FUNCTIONS
// ─────────────────────────────────────────────────────────────

/**
 * GET /plans
 * Returns the full list of available subscription plans.
 *
 * @returns {Promise<{ success: boolean, data: Plan[] }>}
 */
export async function fetchPlans() {
  console.group("%c📡 API CALL  │  GET /plans", "color:#0046AF;font-weight:bold;font-size:13px");
  console.log("%cRequest", "color:gray;font-weight:bold", { url: `${BASE_URL}/plans`, method: "GET" });
  const t0 = performance.now();
  await mockDelay();
  const result = { success: true, data: MOCK_PLANS };
  console.log("%cResponse ✔", "color:#007837;font-weight:bold", result);
  console.log("%cTime", "color:gray", `${(performance.now() - t0).toFixed(0)} ms (mock delay)`);
  console.groupEnd();
  // ── REAL API REPLACEMENT ──────────────────────────────────
  // const res = await fetch(`${BASE_URL}/plans`, {
  //   headers: { Authorization: `Bearer ${getAuthToken()}` },
  // });
  // if (!res.ok) throw new Error("Failed to fetch plans");
  // return res.json();
  // ─────────────────────────────────────────────────────────
  return result;
}

/**
 * GET /plans/{planId}/access
 * Returns the list of module IDs accessible under a given plan.
 *
 * @param {string} planId  — "basic" | "intermediate" | "premium"
 * @returns {Promise<{ success: boolean, data: PlanAccess }>}
 */
export async function fetchPlanAccess(planId) {
  console.group("%c📡 API CALL  │  GET /plans/:planId/access", "color:#ED7D31;font-weight:bold;font-size:13px");
  console.log("%cRequest", "color:gray;font-weight:bold", { url: `${BASE_URL}/plans/${planId}/access`, method: "GET", planId });
  const t0 = performance.now();
  await mockDelay();
  const access = MOCK_ACCESS_MATRIX[planId] ?? MOCK_ACCESS_MATRIX.basic;
  const result = { success: true, data: access };
  console.log("%cResponse ✔", "color:#007837;font-weight:bold", result);
  console.log("%cAllowed Modules", "color:#ED7D31;font-weight:bold", access.allowedModules);
  console.log("%cTime", "color:gray", `${(performance.now() - t0).toFixed(0)} ms (mock delay)`);
  console.groupEnd();
  // ── REAL API REPLACEMENT ──────────────────────────────────
  // const res = await fetch(`${BASE_URL}/plans/${planId}/access`, {
  //   headers: { Authorization: `Bearer ${getAuthToken()}` },
  // });
  // if (!res.ok) throw new Error("Failed to fetch plan access");
  // return res.json();
  // ─────────────────────────────────────────────────────────
  return result;
}

/**
 * GET /users/me/subscription
 * Returns the active subscription for the currently logged-in user.
 *
 * @returns {Promise<{ success: boolean, data: UserSubscription }>}
 */
export async function fetchUserSubscription() {
  console.group("%c📡 API CALL  │  GET /users/me/subscription", "color:#0B98D1;font-weight:bold;font-size:13px");
  console.log("%cRequest", "color:gray;font-weight:bold", { url: `${BASE_URL}/users/me/subscription`, method: "GET" });
  const t0 = performance.now();
  await mockDelay();
  const result = { success: true, data: { ...MOCK_USER_SUBSCRIPTION } };
  console.log("%cResponse ✔", "color:#007837;font-weight:bold", result);
  console.log("%cActive Plan", "color:#0B98D1;font-weight:bold", result.data.planId, "|", "Status:", result.data.status);
  console.log("%cTime", "color:gray", `${(performance.now() - t0).toFixed(0)} ms (mock delay)`);
  console.groupEnd();
  // ── REAL API REPLACEMENT ──────────────────────────────────
  // const res = await fetch(`${BASE_URL}/users/me/subscription`, {
  //   headers: { Authorization: `Bearer ${getAuthToken()}` },
  // });
  // if (!res.ok) throw new Error("Failed to fetch user subscription");
  // return res.json();
  // ─────────────────────────────────────────────────────────
  return result;
}

/**
 * POST /users/me/subscription
 * Activates or upgrades the user's subscription to a new plan.
 *
 * @param {string} planId  — The plan to activate
 * @returns {Promise<{ success: boolean, data: UserSubscription }>}
 */
export async function activateSubscription(planId) {
  console.group("%c📡 API CALL  │  POST /users/me/subscription", "color:#007837;font-weight:bold;font-size:13px");
  console.log("%cRequest", "color:gray;font-weight:bold", {
    url: `${BASE_URL}/users/me/subscription`,
    method: "POST",
    body: { planId },
  });
  const t0 = performance.now();
  await mockDelay(600);

  // Validate planId
  if (!MOCK_ACCESS_MATRIX[planId]) {
    const errResult = { success: false, error: { code: "INVALID_PLAN", message: `Unknown plan: ${planId}` } };
    console.log("%cResponse ✘", "color:#c0392b;font-weight:bold", errResult);
    console.groupEnd();
    return errResult;
  }

  // Update mock state (in-memory only; resets on page refresh)
  MOCK_USER_SUBSCRIPTION.planId = planId;

  const result = {
    success: true,
    data: {
      ...MOCK_USER_SUBSCRIPTION,
      planId,
      status: "active",
      renewsAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    },
  };
  console.log("%cResponse ✔", "color:#007837;font-weight:bold", result);
  console.log("%cPlan Activated", "color:#007837;font-weight:bold", planId.toUpperCase());
  console.log("%cTime", "color:gray", `${(performance.now() - t0).toFixed(0)} ms (mock delay)`);
  console.groupEnd();
  // ── REAL API REPLACEMENT ──────────────────────────────────
  // const res = await fetch(`${BASE_URL}/users/me/subscription`, {
  //   method: "POST",
  //   headers: {
  //     "Content-Type": "application/json",
  //     Authorization: `Bearer ${getAuthToken()}`,
  //   },
  //   body: JSON.stringify({ planId }),
  // });
  // if (!res.ok) throw new Error("Failed to activate subscription");
  // return res.json();
  // ─────────────────────────────────────────────────────────
  return result;
}

/**
 * POST /auth/signup/initiate
 * WordPress side: Initiates the signup by sending a verification email.
 *
 * @param {string} email
 * @returns {Promise<{ success: boolean, message: string }>}
 */
export async function initiateSignup(email) {
  console.group("%c📡 API CALL  │  POST /auth/signup/initiate", "color:#0046AF;font-weight:bold;font-size:13px");
  console.log("%cRequest", "color:gray;font-weight:bold", { url: `${BASE_URL}/auth/signup/initiate`, method: "POST", body: { email } });
  const t0 = performance.now();
  await mockDelay(500);
  const result = { success: true, message: "Verification email sent successfully." };
  console.log("%cResponse ✔", "color:#007837;font-weight:bold", result);
  console.log("%cTime", "color:gray", `${(performance.now() - t0).toFixed(0)} ms (mock delay)`);
  console.groupEnd();
  // ── REAL API REPLACEMENT ──────────────────────────────────
  // const res = await fetch(`${BASE_URL}/auth/signup/initiate`, {
  //   method: "POST",
  //   headers: { "Content-Type": "application/json" },
  //   body: JSON.stringify({ email }),
  // });
  // if (!res.ok) throw new Error("Failed to initiate signup");
  // return res.json();
  // ─────────────────────────────────────────────────────────
  return result;
}

/**
 * GET /auth/signup/verify
 * WordPress side landing: Verifies the email token.
 *
 * @param {string} token
 * @returns {Promise<{ success: boolean, data: { email: string, verified: boolean } }>}
 */
export async function verifyEmailToken(token) {
  console.group("%c📡 API CALL  │  GET /auth/signup/verify", "color:#0B98D1;font-weight:bold;font-size:13px");
  console.log("%cRequest", "color:gray;font-weight:bold", { url: `${BASE_URL}/auth/signup/verify?token=${token}`, method: "GET" });
  const t0 = performance.now();
  await mockDelay(400);
  const result = {
    success: true,
    data: {
      email: "user@eflowware.com",
      verified: true,
    },
  };
  console.log("%cResponse ✔", "color:#007837;font-weight:bold", result);
  console.log("%cTime", "color:gray", `${(performance.now() - t0).toFixed(0)} ms (mock delay)`);
  console.groupEnd();
  // ── REAL API REPLACEMENT ──────────────────────────────────
  // const res = await fetch(`${BASE_URL}/auth/signup/verify?token=${token}`);
  // if (!res.ok) throw new Error("Verification token invalid or expired");
  // return res.json();
  // ─────────────────────────────────────────────────────────
  return result;
}

/**
 * POST /auth/signup/register
 * React side: Completes the user registration with detailed onboarding questions.
 *
 * @param {object} formData
 * @returns {Promise<{ success: boolean, data: { token: string, user: object } }>}
 */
export async function registerUser(formData) {
  console.group("%c📡 API CALL  │  POST /auth/signup/register", "color:#007837;font-weight:bold;font-size:13px");
  console.log("%cRequest", "color:gray;font-weight:bold", { url: `${BASE_URL}/auth/signup/register`, method: "POST", body: formData });
  const t0 = performance.now();
  await mockDelay(800);
  const result = {
    success: true,
    data: {
      token: "mock_jwt_token_xyz123",
      user: {
        id: "usr_mock_001",
        firstName: formData.firstName,
        lastName: formData.lastName,
        username: formData.accountName,
        email: "user@eflowware.com",
        companyName: formData.companyName,
        country: formData.country?.value || formData.country || "",
        industry: formData.industry?.value || formData.industry || "",
        currentRole: formData.currentRole,
        companySize: formData.companySize,
        department: formData.department,
        createdAt: new Date().toISOString(),
      },
    },
  };
  console.log("%cResponse ✔", "color:#007837;font-weight:bold", result);
  console.log("%cTime", "color:gray", `${(performance.now() - t0).toFixed(0)} ms (mock delay)`);
  console.groupEnd();
  // ── REAL API REPLACEMENT ──────────────────────────────────
  // const res = await fetch(`${BASE_URL}/auth/signup/register`, {
  //   method: "POST",
  //   headers: { "Content-Type": "application/json" },
  //   body: JSON.stringify(formData),
  // });
  // if (!res.ok) throw new Error("Registration failed");
  // return res.json();
  // ─────────────────────────────────────────────────────────
  return result;
}

/**
 * POST /projects
 * React side: Creates a new project workspace.
 *
 * @param {object} projectData
 * @returns {Promise<{ success: boolean, data: object }>}
 */
export async function createProject(projectData) {
  console.group("%c📡 API CALL  │  POST /projects", "color:#ED7D31;font-weight:bold;font-size:13px");
  console.log("%cRequest", "color:gray;font-weight:bold", {
    url: `${BASE_URL}/projects`,
    method: "POST",
    body: projectData,
  });
  const t0 = performance.now();
  await mockDelay(600);
  const result = {
    success: true,
    data: {
      id: `proj_${Math.floor(100 + Math.random() * 900)}`,
      code: projectData.code,
      name: projectData.name,
      description: projectData.description,
      excludeFromInsights: projectData.excludeFromInsights || false,
      createdAt: new Date().toISOString(),
    },
  };
  console.log("%cResponse ✔", "color:#007837;font-weight:bold", result);
  console.log("%cTime", "color:gray", `${(performance.now() - t0).toFixed(0)} ms (mock delay)`);
  console.groupEnd();
  // ── REAL API REPLACEMENT ──────────────────────────────────
  // const res = await fetch(`${BASE_URL}/projects`, {
  //   method: "POST",
  //   headers: {
  //     "Content-Type": "application/json",
  //     Authorization: `Bearer ${getAuthToken()}`,
  //   },
  //   body: JSON.stringify(projectData),
  // });
  // if (!res.ok) throw new Error("Failed to create project");
  // return res.json();
  // ─────────────────────────────────────────────────────────
  return result;
}

