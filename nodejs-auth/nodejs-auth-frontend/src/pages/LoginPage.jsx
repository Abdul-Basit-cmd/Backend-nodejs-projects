// ─────────────────────────────────────────────
//  LOGIN PAGE  –  src/pages/LoginPage.js
// ─────────────────────────────────────────────

import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { apiLogin } from "../utils/api";
import ErrorMessage from "../components/ErrorMessage";

export default function LoginPage() {
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError(""); // clear error on change
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    // Basic client-side validation
    if (!form.email || !form.password) {
      setError("Please fill in all fields.");
      return;
    }

    setLoading(true);
    try {
      const data = await apiLogin(form.email, form.password);
      // data.user = { _id, username, email, accessToken }
      loginUser(
        { _id: data.user._id, username: data.user.username, email: data.user.email },
        data.user.accessToken
      );
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-ink-950 flex items-center justify-center px-4">

      {/* Background glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-volt-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full max-w-sm stagger">

        {/* Logo mark */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-8 h-8 bg-volt-500 rounded-lg flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 14 14" fill="none">
              <path d="M7 1L1.5 7.5H6.5L5.5 13L12.5 5.5H7.5L7 1Z" fill="#060608"/>
            </svg>
          </div>
          <span className="font-display font-bold text-xl text-ash-100 tracking-tight">
            AuthKit
          </span>
        </div>

        {/* Heading */}
        <div className="mb-8">
          <h1 className="font-display font-bold text-3xl text-ash-100 leading-tight">
            Welcome back
          </h1>
          <p className="text-ash-400 mt-2 font-body">
            Sign in to your account to continue.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label className="label" htmlFor="email">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              className="input-field"
            />
          </div>

          <div>
            <label className="label" htmlFor="password">Password</label>
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="••••••••"
                value={form.password}
                onChange={handleChange}
                className="input-field pr-11"
              />
              <button
                type="button"
                tabIndex={-1}
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-ash-400 hover:text-ash-200 transition-colors"
              >
                {showPassword ? (
                  // Eye-off icon
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/>
                    <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/>
                    <line x1="1" y1="1" x2="23" y2="23"/>
                  </svg>
                ) : (
                  // Eye icon
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                )}
              </button>
            </div>
          </div>

          <ErrorMessage message={error} />

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full flex items-center justify-center gap-2 mt-2"
          >
            {loading && (
              <span className="w-4 h-4 rounded-full border-2 border-ink-800 border-t-transparent spin-slow" />
            )}
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>

        {/* Register link */}
        <p className="mt-6 text-center text-ash-400 text-sm">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-volt-400 hover:text-volt-300 font-medium transition-colors"
          >
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}
