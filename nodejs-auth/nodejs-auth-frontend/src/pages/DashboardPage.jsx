// ─────────────────────────────────────────────
//  DASHBOARD PAGE  –  src/pages/DashboardPage.js
// ─────────────────────────────────────────────

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { apiGetProfile } from "../utils/api";
import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

// Stat card component used in the dashboard
function StatCard({ label, value, icon, accent = false }) {
  return (
    <div className={`card p-5 flex items-start gap-4 ${accent ? "border-volt-500/30 bg-volt-500/5" : ""}`}>
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${accent ? "bg-volt-500/20" : "bg-ink-700"}`}>
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-ash-400 text-sm font-display">{label}</p>
        <p className={`font-display font-bold text-lg mt-0.5 truncate ${accent ? "text-volt-400" : "text-ash-100"}`}>
          {value}
        </p>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProfile() {
      try {
        const data = await apiGetProfile();
        setProfile(data.user);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, []);

  // Format the joined date nicely
  const joinedDate = profile?.createdAt
    ? new Date(profile.createdAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "—";

  const displayUser = profile || user;
  const initials = displayUser?.username
    ? displayUser.username.slice(0, 2).toUpperCase()
    : "?";

  return (
    <div className="min-h-screen bg-ink-950">
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10">

        {loading ? (
          <Loader />
        ) : (
          <div className="stagger">
            {/* Hero welcome */}
            <div className="mb-8">
              <div className="flex items-center gap-4 mb-2">
                <div className="w-14 h-14 rounded-2xl bg-volt-500/20 border border-volt-500/30 flex items-center justify-center">
                  <span className="font-display font-bold text-xl text-volt-400">{initials}</span>
                </div>
                <div>
                  <p className="text-ash-400 text-sm font-display">Welcome back,</p>
                  <h1 className="font-display font-bold text-3xl text-ash-100 leading-tight">
                    {displayUser?.username}
                  </h1>
                </div>
              </div>
              <p className="text-ash-400 mt-2 max-w-md">
                Your account is active and secured. Here's a snapshot of your profile.
              </p>
            </div>

            <ErrorMessage message={error} />

            {/* Stats grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              <StatCard
                label="Username"
                value={displayUser?.username || "—"}
                accent={true}
                icon={
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-volt-400">
                    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>
                  </svg>
                }
              />
              <StatCard
                label="Email"
                value={displayUser?.email || "—"}
                icon={
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-ash-400">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                  </svg>
                }
              />
              <StatCard
                label="Member since"
                value={joinedDate}
                icon={
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-ash-400">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                  </svg>
                }
              />
            </div>

            {/* Account ID */}
            {profile?._id && (
              <div className="card p-5 mb-6">
                <p className="text-ash-400 text-xs font-display uppercase tracking-wider mb-2">
                  Account ID
                </p>
                <p className="font-mono text-ash-300 text-sm break-all">
                  {profile._id}
                </p>
              </div>
            )}

            {/* Action cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                onClick={() => navigate("/sessions")}
                className="card p-6 text-left hover:border-volt-500/40 hover:bg-volt-500/5 transition-all duration-200 group"
              >
                <div className="w-10 h-10 rounded-xl bg-ink-700 group-hover:bg-volt-500/20 flex items-center justify-center mb-4 transition-colors">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-ash-400 group-hover:text-volt-400 transition-colors">
                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
                  </svg>
                </div>
                <h3 className="font-display font-semibold text-ash-100 mb-1 group-hover:text-volt-400 transition-colors">
                  Active Sessions
                </h3>
                <p className="text-ash-400 text-sm">
                  View all devices where you're currently logged in.
                </p>
              </button>

              <div className="card p-6 opacity-60 cursor-not-allowed select-none">
                <div className="w-10 h-10 rounded-xl bg-ink-700 flex items-center justify-center mb-4">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-ash-400">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  </svg>
                </div>
                <h3 className="font-display font-semibold text-ash-300 mb-1">
                  Security Settings
                </h3>
                <p className="text-ash-400 text-sm">
                  Coming soon — change password, 2FA, and more.
                </p>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
