import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { usePlan } from "../../contexts/PlanContext";

/* ─────────────────────────────────────────────
   PLAN DATA
───────────────────────────────────────────── */
const plans = [
  {
    id: "basic",
    name: "Basic",
    tagline: "Perfect for individuals getting started",
    price: "Free",
    priceSub: "No credit card required",
    accentColor: "#0046AF",
    gradientFrom: "#0046AF",
    gradientTo: "#0B98D1",
    badge: null,
    ctaLabel: "Get Started Free",
    ctaSecondary: null,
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
        items: [
          "Process Builder",
          "Edit Process",
          "Step By Step view",
        ],
      },
    ],
    disabledNote: "Setting, Analytics & Costing modules are locked",
  },
  {
    id: "intermediate",
    name: "Intermediate",
    tagline: "For growing teams that need more tools",
    price: "SGD 7.99",
    priceSub: "per user / month · billed SGD 95.88 annually",
    accentColor: "#ED7D31",
    gradientFrom: "#ED7D31",
    gradientTo: "#F5A623",
    badge: "Most Popular",
    ctaLabel: "Start Free Trial",
    ctaSecondary: "or purchase now",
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
    disabledNote: "Analytics, Allocation & Costing modules are locked",
  },
  {
    id: "premium",
    name: "Premium",
    tagline: "Full power for enterprise operations",
    price: "SGD 14.99",
    priceSub: "per user / month · billed SGD 179.88 annually",
    accentColor: "#007837",
    gradientFrom: "#007837",
    gradientTo: "#00A44B",
    badge: "Full Access",
    ctaLabel: "Sign Up for Free",
    ctaSecondary: "or purchase now",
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
    disabledNote: null,
  },
];

/* ─────────────────────────────────────────────
   CHECK ICON
───────────────────────────────────────────── */
function CheckIcon({ color }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke={color || "#007837"}
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ flexShrink: 0, marginTop: 2 }}
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   LOCK ICON
───────────────────────────────────────────── */
function LockIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#b7b7b7"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ flexShrink: 0, marginTop: 2 }}
    >
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   PLAN CARD
───────────────────────────────────────────── */
function PlanCard({ plan, isSelected, onSelect }) {
  const [hovered, setHovered] = useState(false);
  const isActive = isSelected || hovered;

  return (
    <div
      className="subscription-card"
      style={{
        border: isSelected
          ? `2.5px solid ${plan.accentColor}`
          : "2px solid #E8E8E8",
        boxShadow: isSelected
          ? `0 8px 32px ${plan.accentColor}28`
          : hovered
            ? "0 8px 24px rgba(0,0,0,0.10)"
            : "0 2px 12px rgba(0,0,0,0.06)",
        transform: isSelected ? "translateY(-4px)" : hovered ? "translateY(-2px)" : "none",
        transition: "all 0.28s cubic-bezier(.4,0,.2,1)",
        borderRadius: 20,
        background: "#fff",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        overflow: "hidden",
        cursor: "pointer",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onSelect(plan.id)}
    >
      {/* Top accent bar */}
      <div
        style={{
          height: 6,
          background: `linear-gradient(90deg, ${plan.gradientFrom}, ${plan.gradientTo})`,
          borderRadius: "20px 20px 0 0",
        }}
      />

      <div style={{ padding: "18px 24px 24px", flex: 1, display: "flex", flexDirection: "column" }}>
        {/* ── Header row: check pill (left) + badge pill (right) ── */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            minHeight: 28,
            marginBottom: 10,
          }}
        >
          {/* Selected checkmark pill */}
          {isSelected ? (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 5,
                background: `linear-gradient(135deg, ${plan.gradientFrom}, ${plan.gradientTo})`,
                color: "#fff",
                fontSize: 11,
                fontWeight: 700,
                padding: "3px 10px 3px 6px",
                borderRadius: 20,
                fontFamily: "var(--main-font-family)",
              }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
                stroke="#fff" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Selected
            </div>
          ) : (
            <div /> /* spacer so badge stays right-aligned */
          )}

          {/* Badge */}
          {plan.badge && (
            <div
              style={{
                background: `linear-gradient(90deg, ${plan.gradientFrom}, ${plan.gradientTo})`,
                color: "#fff",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.04em",
                padding: "3px 10px",
                borderRadius: 20,
                fontFamily: "var(--main-font-family)",
                whiteSpace: "nowrap",
              }}
            >
              {plan.badge}
            </div>
          )}
        </div>

        {/* Plan name + tagline */}
        <div style={{ marginBottom: 4 }}>
          <h3
            style={{
              fontSize: 26,
              fontWeight: 700,
              fontFamily: "var(--main-font-family)",
              color: plan.accentColor,
              margin: 0,
              lineHeight: 1.2,
            }}
          >
            {plan.name}
          </h3>
          <p
            style={{
              fontSize: 13,
              color: "#6a6a6a",
              margin: "4px 0 0",
              fontFamily: "var(--main-font-family)",
            }}
          >
            {plan.tagline}
          </p>
        </div>

        {/* Divider */}
        <div
          style={{
            height: 2,
            background: `linear-gradient(90deg, ${plan.gradientFrom}40, transparent)`,
            margin: "16px 0",
            borderRadius: 2,
          }}
        />

        {/* Price */}
        <div style={{ marginBottom: 18, textAlign: "left" }}>
          <span
            style={{
              fontSize: plan.price === "Free" ? 36 : 30,
              fontWeight: 800,
              fontFamily: "var(--main-font-family)",
              color: "#1a1a1a",
              lineHeight: 1,
            }}
          >
            {plan.price}
          </span>
          <p
            style={{
              fontSize: 12,
              color: "#8a8a8a",
              margin: "5px 0 0",
              fontFamily: "var(--main-font-family)",
              lineHeight: 1.4,
            }}
          >
            {plan.priceSub}
          </p>
        </div>

        {/* Features */}
        <div style={{ flex: 1 }}>
          {plan.features.map((section, si) => (
            <div key={si} style={{ marginBottom: 14 }}>
              <p
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  fontFamily: "var(--main-font-family)",
                  color: "#1a1a1a",
                  margin: "0 0 8px",
                }}
              >
                {section.heading}
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 6 }}>
                {section.items.map((item, ii) => (
                  <li
                    key={ii}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 8,
                      fontSize: 13,
                      color: "#4a4a4a",
                      fontFamily: "var(--main-font-family)",
                      lineHeight: 1.45,
                    }}
                  >
                    <CheckIcon color={plan.accentColor} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Locked note */}
          {plan.disabledNote && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                background: "#F5F5F5",
                borderRadius: 8,
                padding: "7px 10px",
                marginTop: 8,
              }}
            >
              <LockIcon />
              <span
                style={{
                  fontSize: 11.5,
                  color: "#aaa",
                  fontFamily: "var(--main-font-family)",
                }}
              >
                {plan.disabledNote}
              </span>
            </div>
          )}
        </div>

        {/* CTA Button — pushed to bottom with marginTop: auto */}
        <div style={{ marginTop: "auto", paddingTop: 20 }}>
          <button
            onClick={(e) => { e.stopPropagation(); onSelect(plan.id); }}
            style={{
              width: "100%",
              padding: "12px 0",
              borderRadius: 50,
              border: "none",
              background: isActive
                ? `linear-gradient(90deg, ${plan.gradientFrom}, ${plan.gradientTo})`
                : "#F0F0F0",
              color: isActive ? "#fff" : "#6a6a6a",
              fontSize: 14,
              fontWeight: 700,
              fontFamily: "var(--main-font-family)",
              cursor: "pointer",
              transition: "all 0.22s ease",
              letterSpacing: "0.02em",
            }}
          >
            {isSelected ? "✓ Current Plan" : plan.ctaLabel}
          </button>

          {/* Secondary link OR same-height invisible spacer so all buttons align */}
          {plan.ctaSecondary ? (
            <p
              style={{
                textAlign: "center",
                margin: "8px 0 0",
                padding: 0,
                lineHeight: "20px",
                fontSize: 12,
                color: plan.accentColor,
                fontFamily: "var(--main-font-family)",
                cursor: "pointer",
                fontWeight: 500,
              }}
            >
              {plan.ctaSecondary}
            </p>
          ) : (
            /* Same height as the <p> above: marginTop(8) + lineHeight(20) = 28px */
            <div style={{ height: 28 }} aria-hidden="true" />
          )}

        </div>

      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   SUBSCRIPTION PAGE
───────────────────────────────────────────── */
function Subscription() {
  const { plan, selectPlan } = usePlan();
  const navigate = useNavigate();
  const [confirming, setConfirming] = useState(false);
  const [chosen, setChosen] = useState(plan);

  const handleSelect = (id) => {
    setChosen(id);
  };

  const handleConfirm = () => {
    setConfirming(true);
    selectPlan(chosen);
    setTimeout(() => {
      setConfirming(false);
      navigate("/process-builder");
    }, 900);
  };

  return (
    <section
      className="subscription-page-wrap"
      style={{
        minHeight: "100vh",
        backgroundImage: "url(/assets/login/signup-bg.png)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        padding: "48px 20px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Page header */}
      <div style={{ textAlign: "center", maxWidth: 640, marginBottom: 40 }}>
        <div
          style={{
            display: "inline-block",
            background: "rgba(237,125,49,0.10)",
            color: "#ED7D31",
            fontFamily: "var(--main-font-family)",
            fontSize: 13,
            fontWeight: 600,
            padding: "5px 16px",
            borderRadius: 20,
            marginBottom: 14,
            letterSpacing: "0.05em",
          }}
        >
          SUBSCRIPTION PLANS
        </div>
        <h1
          style={{
            fontSize: "clamp(28px, 5vw, 40px)",
            fontWeight: 800,
            fontFamily: "var(--main-font-family)",
            color: "#1a1a1a",
            margin: "0 0 12px",
            lineHeight: 1.2,
          }}
        >
          Choose Your Plan
        </h1>
        <p
          style={{
            fontSize: 16,
            color: "#6a6a6a",
            fontFamily: "var(--main-font-family)",
            lineHeight: 1.6,
            margin: 0,
          }}
        >
          Select the plan that fits your team's needs. You can upgrade anytime.
          Your selected plan controls which features are available in your dashboard.
        </p>
      </div>

      {/* Current plan pill */}
      <div
        style={{
          background: "rgba(255,255,255,0.85)",
          borderRadius: 30,
          padding: "8px 20px",
          marginBottom: 28,
          fontSize: 13,
          fontFamily: "var(--main-font-family)",
          color: "#4a4a4a",
          boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
          backdropFilter: "blur(6px)",
        }}
      >
        Current active plan:{" "}
        <strong style={{ color: plans.find((p) => p.id === plan)?.accentColor }}>
          {plans.find((p) => p.id === plan)?.name}
        </strong>
      </div>

      {/* Cards grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 24,
          width: "100%",
          maxWidth: 980,
          alignItems: "stretch",
        }}
      >
        {plans.map((p) => (
          <PlanCard
            key={p.id}
            plan={p}
            isSelected={chosen === p.id}
            onSelect={handleSelect}
          />
        ))}
      </div>

      {/* Confirm button */}
      {chosen !== plan && (
        <button
          onClick={handleConfirm}
          disabled={confirming}
          style={{
            marginTop: 36,
            padding: "14px 48px",
            borderRadius: 50,
            border: "none",
            background: confirming
              ? "#ccc"
              : "linear-gradient(90deg, #ED7D31, #F5A623)",
            color: "#fff",
            fontSize: 16,
            fontWeight: 700,
            fontFamily: "var(--main-font-family)",
            cursor: confirming ? "not-allowed" : "pointer",
            boxShadow: "0 4px 20px rgba(237,125,49,0.35)",
            transition: "all 0.22s ease",
            letterSpacing: "0.02em",
          }}
        >
          {confirming ? "Activating…" : `Activate ${plans.find((p) => p.id === chosen)?.name} Plan`}
        </button>
      )}

      {chosen === plan && (
        <button
          onClick={() => navigate("/process-builder")}
          style={{
            marginTop: 36,
            padding: "14px 48px",
            borderRadius: 50,
            border: "2px solid #E8E8E8",
            background: "#fff",
            color: "#4a4a4a",
            fontSize: 16,
            fontWeight: 600,
            fontFamily: "var(--main-font-family)",
            cursor: "pointer",
            transition: "all 0.22s ease",
          }}
        >
          Continue to Dashboard →
        </button>
      )}

      {/* Footer note */}
      <p
        style={{
          marginTop: 24,
          fontSize: 12,
          color: "#888",
          fontFamily: "var(--main-font-family)",
          textAlign: "center",
        }}
      >
        All plans include a 1 project free trial · Cancel anytime
      </p>
    </section>
  );
}

export default Subscription;
