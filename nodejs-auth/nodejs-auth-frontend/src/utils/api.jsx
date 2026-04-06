// ─────────────────────────────────────────────
//  API HELPER  –  src/utils/api.js
//
//  All network calls go through `apiFetch`.
//  If a request comes back 401 it tries to
//  refresh the access token once, then retries.
//  If refresh also fails → logout + redirect.
// ─────────────────────────────────────────────

const BASE_URL = "http://localhost:3000/api/auth";

// ── Token helpers ────────────────────────────
export function getAccessToken() {
  return localStorage.getItem("accessToken");
}

export function saveAccessToken(token) {
  localStorage.setItem("accessToken", token);
}

export function removeAccessToken() {
  localStorage.removeItem("accessToken");
}

// ── Refresh the access token using the cookie ─
async function refreshAccessToken() {
  const res = await fetch(`${BASE_URL}/refresh-token`, {
    method: "GET",
    credentials: "include", // sends the httpOnly refresh-token cookie
  });

  if (!res.ok) {
    throw new Error("Refresh failed");
  }

  const data = await res.json();
  saveAccessToken(data.accessToken);
  return data.accessToken;
}

// ── Core fetch wrapper ───────────────────────
//
//  Usage:
//    apiFetch("/profile")
//    apiFetch("/login", { method: "POST", body: { email, password } })
//
export async function apiFetch(endpoint, options = {}) {
  const { body, ...restOptions } = options;

  // Build request options
  const requestOptions = {
    ...restOptions,
    credentials: "include", // always send cookies
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  };

  // Attach access token if we have one
  const token = getAccessToken();
  if (token) {
    requestOptions.headers["Authorization"] = `Bearer ${token}`;
  }

  // Stringify body if present
  if (body) {
    requestOptions.body = JSON.stringify(body);
  }

  let response = await fetch(`${BASE_URL}${endpoint}`, requestOptions);

  // ── Handle 401: try refreshing once ─────────
  if (response.status === 401) {
    try {
      const newToken = await refreshAccessToken();

      // Retry original request with new token
      requestOptions.headers["Authorization"] = `Bearer ${newToken}`;
      response = await fetch(`${BASE_URL}${endpoint}`, requestOptions);
    } catch {
      // Refresh failed — clean up and redirect to login
      removeAccessToken();
      window.location.href = "/login";
      return; // stop execution
    }
  }

  // Parse JSON response
  const data = await response.json();

  // If the retried request also failed, throw with the server message
  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
}

// ── Named API calls ──────────────────────────

export async function apiRegister(username, email, password) {
  return apiFetch("/register", {
    method: "POST",
    body: { username, email, password },
  });
}

export async function apiLogin(email, password) {
  return apiFetch("/login", {
    method: "POST",
    body: { email, password },
  });
}

export async function apiGetProfile() {
  return apiFetch("/profile");
}

export async function apiGetSessions() {
  return apiFetch("/sessions");
}

export async function apiLogout() {
  return apiFetch("/logout", { method: "POST" });
}
