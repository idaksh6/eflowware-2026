import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import Logo from "./Logo";
import { usePlan } from "../../contexts/PlanContext";

/* ─────────────────────────────────────────────
   MENU STRUCTURE
───────────────────────────────────────────── */
const menuGroups = [
  {
    id: "processes",
    label: "Processes",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"
        className="w-4 h-4 flex-shrink-0">
        <path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18" />
      </svg>
    ),
    children: [
      { name: "Process Builder", path: "/process-builder" },
      { name: "Edit Process", path: "/edit-process" },
      { name: "Step By Step", path: "/step-by-step" },
    ],
  },
  {
    id: "settings",
    label: "Setting",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"
        className="w-4 h-4 flex-shrink-0">
        <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
    children: [
      { name: "Motion Timer", path: "/motion-timer" },
      { name: "Resource Calculator", path: "/resource-calculator" },
    ],
  },
  {
    id: "transacted-volume",
    label: "Transacted Volume",
    path: "/money-talk",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"
        className="w-4 h-4 flex-shrink-0">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  },
  {
    id: "allocation-logic",
    label: "Allocation Logic",
    path: "/allocation-logic",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"
        className="w-4 h-4 flex-shrink-0">
        <circle cx="18" cy="18" r="3" /><circle cx="6" cy="6" r="3" />
        <path d="M13 6h3a2 2 0 0 1 2 2v7" /><line x1="6" y1="9" x2="6" y2="21" />
      </svg>
    ),
  },
  {
    id: "activity-costing",
    label: "Activity Costing",
    path: "/activity-costing",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"
        className="w-4 h-4 flex-shrink-0">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    id: "project-costing",
    label: "Project Costing",
    path: "/project-costing",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"
        className="w-4 h-4 flex-shrink-0">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    id: "analytics",
    label: "Analytics & Reports",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"
        className="w-4 h-4 flex-shrink-0">
        <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    ),
    children: [
      { name: "Executive Dashboard", path: "/executive-dashboard" },
      { name: "Customized Reports", path: "/customized-reports" },
    ],
  },
];

/* ─────────────────────────────────────────────
   CHEVRON ICON
───────────────────────────────────────────── */
function ChevronIcon({ open }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-3 h-3 flex-shrink-0"
      style={{
        transition: "transform 0.22s ease",
        transform: open ? "rotate(90deg)" : "rotate(0deg)",
      }}
    >
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   HAMBURGER ICON
───────────────────────────────────────────── */
function HamburgerIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
      style={{ width: 22, height: 22 }}>
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   CLOSE ICON
───────────────────────────────────────────── */
function CloseIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
      style={{ width: 20, height: 20 }}>
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   LOCK BADGE
───────────────────────────────────────────── */
function LockBadge() {
  return (
    <svg
      width="12" height="12" viewBox="0 0 24 24" fill="none"
      stroke="#c8c8c8" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"
      style={{ flexShrink: 0, marginLeft: "auto" }}
    >
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   SIDEBAR NAV CONTENT  (shared between desktop
   fixed panel & mobile slide-over drawer)
───────────────────────────────────────────── */
function SidebarContent({ collapsed, onLinkClick }) {
  const location = useLocation();
  const { canAccess, plan } = usePlan();

  const [openGroups, setOpenGroups] = useState(() => {
    const initial = {};
    menuGroups.forEach((g) => {
      if (g.children) {
        initial[g.id] = g.children.some((c) => location.pathname.startsWith(c.path));
      }
    });
    return initial;
  });

  // Re-open the active group when route changes (e.g. deep link)
  useEffect(() => {
    setOpenGroups((prev) => {
      const next = { ...prev };
      menuGroups.forEach((g) => {
        if (g.children && g.children.some((c) => location.pathname.startsWith(c.path))) {
          next[g.id] = true;
        }
      });
      return next;
    });
  }, [location.pathname]);

  const toggleGroup = (id) =>
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));

  const isChildActive = (children) =>
    children?.some((c) => location.pathname.startsWith(c.path));

  return (
    <nav
      style={{ flex: 1, overflowY: "auto", overflowX: "hidden", padding: "10px 0" }}
      className="sidebar-nav"
    >
      {menuGroups.map((group) => {
        const hasChildren = Boolean(group.children);
        const isOpen = openGroups[group.id];
        const planLocked = !canAccess(group.id);
        const groupActive = !planLocked && (
          hasChildren
            ? isChildActive(group.children)
            : location.pathname === group.path
        );

        /* ── Flat item (no children) ── */
        if (!hasChildren) {
          if (planLocked) {
            return (
              <div key={group.id} className="sidebar-item-wrap">
                <Link
                  to="/step-by-step"
                  onClick={onLinkClick}
                  className="sidebar-flat-item sidebar-flat-item--plan-locked"
                  title={collapsed ? `${group.label} — Upgrade to unlock` : "Upgrade plan to unlock"}
                >
                  <span className="sidebar-item-icon">{group.icon}</span>
                  {!collapsed && (
                    <>
                      <span className="sidebar-item-label">{group.label}</span>
                      <LockBadge />
                    </>
                  )}
                </Link>
              </div>
            );
          }
          return (
            <div key={group.id} className="sidebar-item-wrap">
              <Link
                to={group.path}
                onClick={onLinkClick}
                className={`sidebar-flat-item${groupActive ? " sidebar-flat-item--active" : ""}`}
                title={collapsed ? group.label : ""}
              >
                <span className="sidebar-item-icon">{group.icon}</span>
                {!collapsed && (
                  <span className="sidebar-item-label">{group.label}</span>
                )}
              </Link>
            </div>
          );
        }

        /* ── Group with children ── */
        if (planLocked) {
          return (
            <div key={group.id} className="sidebar-item-wrap">
              <Link
                to="/step-by-step"
                onClick={onLinkClick}
                className="sidebar-group-btn sidebar-group-btn--plan-locked"
                title={collapsed ? `${group.label} — Upgrade to unlock` : "Upgrade plan to unlock"}
                style={{ textDecoration: "none" }}
              >
                <span className="sidebar-item-icon">{group.icon}</span>
                {!collapsed && (
                  <>
                    <span className="sidebar-item-label">{group.label}</span>
                    <LockBadge />
                  </>
                )}
              </Link>
            </div>
          );
        }

        return (
          <div key={group.id} className="sidebar-item-wrap">
            <button
              className={`sidebar-group-btn${groupActive ? " sidebar-group-btn--active" : ""}`}
              onClick={() => !collapsed && toggleGroup(group.id)}
              title={collapsed ? group.label : ""}
              style={{ cursor: collapsed ? "default" : "pointer" }}
            >
              <span className="sidebar-item-icon">{group.icon}</span>
              {!collapsed && (
                <>
                  <span className="sidebar-item-label">{group.label}</span>
                  <ChevronIcon open={isOpen} />
                </>
              )}
            </button>

            {!collapsed && (
              <div
                className="sidebar-children"
                style={{
                  maxHeight: isOpen ? `${group.children.length * 44}px` : "0px",
                  overflow: "hidden",
                  transition: "max-height 0.25s cubic-bezier(.4,0,.2,1)",
                }}
              >
                {group.children.map((child) => {
                  const childActive = location.pathname.startsWith(child.path);
                  return (
                    <Link
                      key={child.path}
                      to={child.path}
                      onClick={onLinkClick}
                      className={`sidebar-child-item${childActive ? " sidebar-child-item--active" : ""}`}
                    >
                      <span
                        className="sidebar-child-dot"
                        style={{ background: childActive ? "#ed7d31" : "#D9D9D9" }}
                      />
                      {child.name}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}

/* ─────────────────────────────────────────────
   USER ACTIONS (bottom of sidebar)
───────────────────────────────────────────── */
function UserActions({ collapsed }) {
  if (collapsed) {
    return (
      <div className="sidebar-user-actions sidebar-user-actions--collapsed">
        <Link to="#" title="Profile" style={{ display: "flex" }}>
          <img src="/assets/home/Header/usericon.png" alt="Profile"
            style={{ width: 22, height: 22 }} />
        </Link>
        <Link to="" title="Logout" style={{ display: "flex" }}>
          <img src="/assets/home/Header/logout.png" alt="Logout"
            style={{ width: 22, height: 22 }} />
        </Link>
      </div>
    );
  }
  return (
    <div className="sidebar-user-actions">
      <Link to="#" title="Profile" className="sidebar-user-link">
        <img src="/assets/home/Header/usericon.png" alt="Profile"
          style={{ width: 24, height: 24 }} />
        <span>Profile</span>
      </Link>
      <Link to="" title="Logout" className="sidebar-user-link">
        <img src="/assets/home/Header/logout.png" alt="Logout"
          style={{ width: 24, height: 24 }} />
        <span>Logout</span>
      </Link>
    </div>
  );
}

/* ─────────────────────────────────────────────
   MAIN SIDEBAR COMPONENT
───────────────────────────────────────────── */
function Sidebar({ collapsed, onToggle }) {
  // Mobile drawer open/close state
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Prevent body scroll when mobile drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      {/* ══════════════════════════════════════
          MOBILE TOP BAR  (visible only on mobile)
      ══════════════════════════════════════ */}
      <div className="sidebar-mobile-topbar">
        <button
          id="sidebar-hamburger-btn"
          className="sidebar-hamburger-btn"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          <HamburgerIcon />
        </button>
        <div className="sidebar-mobile-logo">
          <Logo />
        </div>
        {/* Right side placeholder for alignment */}
        <div style={{ width: 38 }} />
      </div>

      {/* ══════════════════════════════════════
          MOBILE OVERLAY BACKDROP
      ══════════════════════════════════════ */}
      <div
        className={`sidebar-mobile-backdrop${mobileOpen ? " sidebar-mobile-backdrop--visible" : ""}`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />

      {/* ══════════════════════════════════════
          MOBILE DRAWER  (slides in from left)
      ══════════════════════════════════════ */}
      <aside
        className={`sidebar-mobile-drawer${mobileOpen ? " sidebar-mobile-drawer--open" : ""}`}
        aria-label="Mobile navigation"
      >
        {/* Drawer header */}
        <div className="sidebar-drawer-header">
          <Logo />
          <button
            className="sidebar-drawer-close"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Nav content — always expanded in mobile */}
        <SidebarContent collapsed={false} onLinkClick={() => setMobileOpen(false)} />

        {/* User actions */}
        <UserActions collapsed={false} />
      </aside>

      {/* ══════════════════════════════════════
          DESKTOP SIDEBAR  (hidden on mobile)
      ══════════════════════════════════════ */}
      <aside
        id="sidebar-dashboard"
        className="sidebar-desktop"
        style={{ width: collapsed ? "60px" : "220px" }}
      >
        {/* Logo + collapse toggle */}
        <div className={`sidebar-header${collapsed ? " sidebar-header--collapsed" : ""}`}>
          {!collapsed && (
            <div style={{ display: "flex", alignItems: "center" }}>
              <Logo />
            </div>
          )}
          <button
            id="sidebar-toggle-btn"
            className="sidebar-toggle-btn"
            onClick={onToggle}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
                className="w-5 h-5">
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
                className="w-5 h-5">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            )}
          </button>
        </div>

        {/* Nav content */}
        <SidebarContent collapsed={collapsed} onLinkClick={null} />

        {/* User actions */}
        <UserActions collapsed={collapsed} />
      </aside>
    </>
  );
}

export default Sidebar;
