// ─────────────────────────────────────────────
//  AUTH CONTEXT  –  src/context/AuthContext.js
//
//  Holds the logged-in user and exposes helpers
//  for login / logout used across the whole app.
// ─────────────────────────────────────────────

import React, { createContext, useContext, useState, useEffect } from "react";
import {
  getAccessToken,
  saveAccessToken,
  removeAccessToken,
  apiGetProfile,
  apiLogout,
} from "../utils/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);       // { _id, username, email }
  const [loading, setLoading] = useState(true); // true while we check existing session

  // ── On mount: restore session if token exists ─
  useEffect(() => {
    async function restoreSession() {
      const token = getAccessToken();
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const data = await apiGetProfile();
        setUser(data.user);
      } catch {
        // Token invalid/expired and refresh also failed (apiFetch handles redirect)
        removeAccessToken();
      } finally {
        setLoading(false);
      }
    }

    restoreSession();
  }, []);

  // ── Called after a successful login ──────────
  function loginUser(userData, accessToken) {
    saveAccessToken(accessToken);
    setUser(userData);
  }

  // ── Called on logout ──────────────────────────
  async function logoutUser() {
    try {
      await apiLogout();
    } catch {
      // Even if the API call fails we still clear local state
    } finally {
      removeAccessToken();
      setUser(null);
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, loginUser, logoutUser }}>
      {children}
    </AuthContext.Provider>
  );
}

// Convenient hook
export function useAuth() {
  return useContext(AuthContext);
}
