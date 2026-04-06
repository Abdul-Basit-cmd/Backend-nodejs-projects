// ─────────────────────────────────────────────
//  REGISTER PAGE  –  src/pages/RegisterPage.js
// ─────────────────────────────────────────────

import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { apiRegister } from "../utils/api";
import ErrorMessage from "../components/ErrorMessage";

export default function RegisterPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  }

  // Password strength checker (simple)
  function getPasswordStrength(pw) {
    if (!pw) return null;
    const checks = [
      pw.length >= 8,
      /[0-9]/.test(pw),
      /[^a-zA-Z0-9]/.test(pw),
      /[A-Z]/.test(pw),
    ];
    const score = checks.filter(Boolean).length;
    if (score <= 1) return { label: "Weak", color: "bg-ember-500", width: "w-1/4" };
    if (score === 2) return { label: "Fair", color: "bg-yellow-500", width: "w-2/4" };
    if (score === 3) return { label: "Good", color: "bg-blue-400", width: "w-3/4" };
    return { label: "Strong", color: "bg-volt-500", width: "w-full" };
  }

  const strength = getPasswordStrength(form.password);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!form.username || !form.email || !form.password || !form.confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      await apiRegister(form.username, form.email, form.password);
      // Registration successful → redirect to login with a success indicator
      navigate("/login?registered=1");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-ink-950 flex items-center justify-center px-4 py-12">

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
            Create account
          </h1>
          <p className="text-ash-400 mt-2 font-body">
            Get started in seconds. No credit card required.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label className="label" htmlFor="username">Username</label>
            <input
              id="username"
              name="username"
              type="text"
              autoComplete="username"
              placeholder="cooluser42"
              value={form.username}
              onChange={handleChange}
              className="input-field"
            />
          </div>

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
                autoComplete="new-password"
                placeholder="Min 8 chars, 1 number, 1 symbol"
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
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/>
                    <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/>
                    <line x1="1" y1="1" x2="23" y2="23"/>
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                )}
              </button>
            </div>

            {/* Password strength bar */}
            {strength && (
              <div className="mt-2">
                <div className="h-1 bg-ink-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${strength.color} ${strength.width}`}
                  />
                </div>
                <p className="text-ash-400 text-xs mt-1 font-mono">
                  Strength: <span className="text-ash-200">{strength.label}</span>
                </p>
              </div>
            )}
          </div>

          <div>
            <label className="label" htmlFor="confirmPassword">Confirm password</label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="••••••••"
              value={form.confirmPassword}
              onChange={handleChange}
              className={`input-field ${
                form.confirmPassword && form.confirmPassword !== form.password
                  ? "border-ember-500/50 focus:border-ember-500 focus:ring-ember-500/20"
                  : ""
              }`}
            />
            {form.confirmPassword && form.confirmPassword !== form.password && (
              <p className="text-ember-400 text-xs mt-1 font-mono">Passwords don't match</p>
            )}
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
            {loading ? "Creating account…" : "Create account"}
          </button>
        </form>

        {/* Terms note */}
        <p className="mt-4 text-center text-ash-400 text-xs leading-relaxed">
          By creating an account you agree to our{" "}
          <span className="text-ash-300 underline cursor-pointer">Terms</span> and{" "}
          <span className="text-ash-300 underline cursor-pointer">Privacy Policy</span>.
        </p>

        {/* Login link */}
        <p className="mt-5 text-center text-ash-400 text-sm">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-volt-400 hover:text-volt-300 font-medium transition-colors"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
