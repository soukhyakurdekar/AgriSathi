
const AUTH_API = (
  import.meta.env.VITE_AUTH_API_URL ||
  "http://127.0.0.1:8001"
).replace(/\/$/, "");

async function authRequest(endpoint, options = {}) {
  const response = await fetch(`${AUTH_API}${endpoint}`, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers
    }
  });

  const data = await response.json().catch(() => ({}));

 if (!response.ok) {
  const error = new Error(
    data.detail || "Authentication request failed"
  );
  error.status = response.status;
  throw error;
}

  return data;
}

export function registerUser(userData) {
  return authRequest("/auth/register", {
    method: "POST",
    body: JSON.stringify(userData)
  });
}

export function loginUser(credentials) {
  return authRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify(credentials)
  });
}

export function getCurrentUser() {
  return authRequest("/auth/me");
}

export function logoutUser() {
  return authRequest("/auth/logout", {
    method: "POST"
  });
}
