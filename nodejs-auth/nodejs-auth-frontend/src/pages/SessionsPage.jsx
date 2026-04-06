// ─────────────────────────────────────────────
//  SESSIONS PAGE  –  src/pages/SessionsPage.js
// ─────────────────────────────────────────────

import { useState, useEffect } from "react";
import { apiGetSessions } from "../utils/api";
import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

// Detect device type from userAgent string
function parseDevice(userAgent = "") {
  if (!userAgent) return { type: "Unknown", browser: "Unknown", os: "Unknown" };

  const ua = userAgent.toLowerCase();

  // OS
  let os = "Unknown";
  if (ua.includes("windows")) os = "Windows";
  else if (ua.includes("mac os") || ua.includes("macintosh")) os = "macOS";
  else if (ua.includes("linux")) os = "Linux";
  else if (ua.includes("android")) os = "Android";
  else if (ua.includes("iphone") || ua.includes("ipad")) os = "iOS";

  // Browser
  let browser = "Unknown";
  if (ua.includes("edg/")) browser = "Edge";
  else if (ua.includes("chrome")) browser = "Chrome";
  else if (ua.includes("firefox")) browser = "Firefox";
  else if (ua.includes("safari")) browser = "Safari";
  else if (ua.includes("opera")) browser = "Opera";

  // Device type
  let type = "Desktop";
  if (ua.includes("mobile") || ua.includes("android") || ua.includes("iphone"))
    type = "Mobile";
  else if (ua.includes("tablet") || ua.includes("ipad")) type = "Tablet";

  return { type, browser, os };
}

// Format relative time (e.g. "2 hours ago")
function timeAgo(dateStr) {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now - date;
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSecs < 60) return "Just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

// Device icon based on type
function DeviceIcon({ type }) {
  if (type === "Mobile") {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>
      </svg>
    );
  }
  if (type === "Tablet") {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>
      </svg>
    );
  }
  // Desktop
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
    </svg>
  );
}

// Individual session card
function SessionCard({ session, index }) {
  const device = parseDevice(session.userAgent);
  const isFirst = index === 0; // Assume most recent = current session

  return (
    <div
      className={`card p-5 transition-all duration-200 hover:border-ash-400/20 ${
        isFirst ? "border-volt-500/30 bg-volt-500/5" : ""
      }`}
      style={{ animationDelay: `${index * 0.06}s` }}
    >
      <div className="flex items-start gap-4">
        {/* Device icon */}
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
            isFirst ? "bg-volt-500/20 text-volt-400" : "bg-ink-700 text-ash-400"
          }`}
        >
          <DeviceIcon type={device.type} />
        </div>

        {/* Main info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className="font-display font-semibold text-ash-100 text-sm">
              {device.browser} on {device.os}
            </span>
            {isFirst && (
              <span className="bg-volt-500/20 text-volt-400 text-xs font-mono px-2 py-0.5 rounded-full border border-volt-500/30">
                Current
              </span>
            )}
          </div>

          {/* IP + time */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1.5">
            <div className="flex items-center gap-1.5 text-ash-400 text-xs font-mono">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
              </svg>
              {session.ip || "IP unavailable"}
            </div>
            <div className="flex items-center gap-1.5 text-ash-400 text-xs font-mono">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
              </svg>
              {timeAgo(session.createdAt)}
            </div>
          </div>

          {/* User agent (truncated) */}
          <p className="text-ash-400 text-xs mt-2 font-mono truncate opacity-50">
            {session.userAgent}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function SessionsPage() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadSessions() {
      try {
        const data = await apiGetSessions();
        setSessions(data.sessions || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadSessions();
  }, []);

  return (
    <div className="min-h-screen bg-ink-950">
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10">

        {/* Page header */}
        <div className="mb-8 stagger">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-xl bg-ink-700 flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-ash-300">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
              </svg>
            </div>
            <h1 className="font-display font-bold text-3xl text-ash-100">
              Active Sessions
            </h1>
          </div>
          <p className="text-ash-400">
            All devices currently logged into your account.
          </p>
        </div>

        <ErrorMessage message={error} />

        {loading ? (
          <Loader />
        ) : sessions.length === 0 ? (
          // Empty state
          <div className="card p-12 flex flex-col items-center justify-center text-center">
            <div className="w-14 h-14 rounded-2xl bg-ink-700 flex items-center justify-center mb-4">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="text-ash-400">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </div>
            <h3 className="font-display font-semibold text-ash-200 mb-2">No active sessions</h3>
            <p className="text-ash-400 text-sm max-w-xs">
              No active sessions found. You may need to log in again.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {/* Summary bar */}
            <div className="flex items-center justify-between mb-4">
              <p className="text-ash-400 text-sm font-mono">
                <span className="text-ash-100 font-semibold">{sessions.length}</span>{" "}
                active session{sessions.length !== 1 ? "s" : ""}
              </p>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-volt-500 animate-pulse" />
                <span className="text-ash-400 text-xs font-mono">Live</span>
              </div>
            </div>

            {sessions.map((session, index) => (
              <SessionCard key={session._id} session={session} index={index} />
            ))}

            {/* Security note */}
            <div className="mt-6 p-4 rounded-xl bg-ink-800/60 border border-ink-600 flex gap-3">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-ash-400 shrink-0 mt-0.5">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
              <p className="text-ash-400 text-xs leading-relaxed">
                If you see a session you don't recognize, log out immediately and change your password. Sessions expire automatically after 7 days of inactivity.
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
