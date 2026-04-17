const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "http://localhost:3001").replace(/\/$/, "");

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    ...options
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || "Request failed");
  }

  return data;
}

export function fetchSession(sessionCode) {
  return request(`/api/sessions/${encodeURIComponent(sessionCode)}`);
}

export function fetchSessionQuestions(sessionCode) {
  return request(`/api/sessions/${encodeURIComponent(sessionCode)}/questions`);
}

export function submitAttempt(payload) {
  return request("/api/attempts", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}
