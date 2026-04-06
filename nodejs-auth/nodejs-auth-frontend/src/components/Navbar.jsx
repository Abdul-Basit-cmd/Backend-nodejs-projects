// ─────────────────────────────────────────────
//  NAVBAR  –  src/components/Navbar.js
// ─────────────────────────────────────────────

import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";

export default function Navbar() {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    await logoutUser();
    navigate("/login");
  }

  // Avatar initials
  const initials = user?.username
    ? user.username.slice(0, 2).toUpperCase()
    : "?";

  const navLinks = [
    { label: "Dashboard", path: "/dashboard" },
    { label: "Sessions", path: "/sessions" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-ink-700 bg-ink-950/80 backdrop-blur-xl">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 bg-volt-500 rounded-md flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 1L1.5 7.5H6.5L5.5 13L12.5 5.5H7.5L7 1Z" fill="#060608" strokeWidth="0.5"/>
            </svg>
          </div>
          <span className="font-display font-bold text-ash-100 tracking-tight">
            AuthKit
          </span>
        </div>

        {/* Nav links */}
        <nav className="hidden sm:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <button
                key={link.path}
                onClick={() => navigate(link.path)}
                className={`
                  px-4 py-2 rounded-lg font-display text-sm font-medium transition-all duration-150
                  ${isActive
                    ? "bg-ink-700 text-ash-100"
                    : "text-ash-400 hover:text-ash-200 hover:bg-ink-800"
                  }
                `}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* User + logout */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2.5">
            {/* Avatar */}
            <div className="w-8 h-8 rounded-full bg-volt-500/20 border border-volt-500/30 flex items-center justify-center">
              <span className="text-volt-400 font-display font-bold text-xs">
                {initials}
              </span>
            </div>
            <div className="hidden sm:block">
              <p className="text-ash-100 font-display font-medium text-sm leading-none">
                {user?.username}
              </p>
              <p className="text-ash-400 font-mono text-xs mt-0.5 leading-none">
                {user?.email}
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="btn-ghost text-sm py-2 px-3 flex items-center gap-2"
          >
            {loggingOut ? (
              <span className="w-4 h-4 rounded-full border border-ash-400 border-t-transparent spin-slow inline-block" />
            ) : (
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M5 2H2.5A1.5 1.5 0 001 3.5v7A1.5 1.5 0 002.5 12H5M9.5 9.5L13 7m0 0L9.5 4.5M13 7H5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>

      </div>

      {/* Mobile nav */}
      <div className="sm:hidden flex border-t border-ink-800 px-4">
        {navLinks.map((link) => {
          const isActive = location.pathname === link.path;
          return (
            <button
              key={link.path}
              onClick={() => navigate(link.path)}
              className={`
                flex-1 py-2.5 text-center font-display text-sm font-medium transition-all
                ${isActive ? "text-volt-500 border-b-2 border-volt-500" : "text-ash-400"}
              `}
            >
              {link.label}
            </button>
          );
        })}
      </div>
    </header>
  );
}
