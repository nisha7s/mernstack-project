/* js/api.js
   Small wrapper around fetch() that:
   - points at the backend API base URL
   - attaches the JWT token automatically
   - throws readable errors so pages can show toasts
*/

const API_BASE_URL = "http://localhost:5000/api";

const Auth = {
  getToken() {
    return localStorage.getItem("dlp_token");
  },
  getUser() {
    const raw = localStorage.getItem("dlp_user");
    return raw ? JSON.parse(raw) : null;
  },
  setSession(user, token) {
    localStorage.setItem("dlp_token", token);
    localStorage.setItem("dlp_user", JSON.stringify(user));
  },
  updateUser(partial) {
    const user = { ...(this.getUser() || {}), ...partial };
    localStorage.setItem("dlp_user", JSON.stringify(user));
  },
  logout() {
    localStorage.removeItem("dlp_token");
    localStorage.removeItem("dlp_user");
    window.location.href = "index.html";
  },
  requireAuth() {
    if (!this.getToken()) {
      window.location.href = "index.html";
    }
  },
  redirectIfLoggedIn() {
    if (this.getToken()) {
      window.location.href = "dashboard.html";
    }
  },
};

/**
 * Generic request helper.
 * @param {string} endpoint - e.g. "/income"
 * @param {object} options - { method, body, isFormData }
 */
async function apiRequest(endpoint, options = {}) {
  const { method = "GET", body, isFormData = false } = options;

  const headers = {};
  const token = Auth.getToken();
  if (token) headers["Authorization"] = `Bearer ${token}`;
  if (!isFormData) headers["Content-Type"] = "application/json";

  const config = { method, headers };
  if (body) config.body = isFormData ? body : JSON.stringify(body);

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, config);
  } catch (networkErr) {
    throw new Error("Could not reach the server. Is the backend running?");
  }

  let data = {};
  try {
    data = await response.json();
  } catch (e) {
    // no JSON body (e.g. empty response) - that's fine
  }

  if (!response.ok) {
    if (response.status === 401) {
      // token expired / invalid -> send back to login
      Auth.logout();
    }
    throw new Error(data.message || "Something went wrong. Please try again.");
  }

  return data;
}

const Api = {
  // ---- Auth ----
  signup: (payload) => apiRequest("/auth/signup", { method: "POST", body: payload }),
  login: (payload) => apiRequest("/auth/login", { method: "POST", body: payload }),
  me: () => apiRequest("/auth/me"),

  // ---- User / Profile ----
  updateProfile: (payload) => apiRequest("/users/profile", { method: "PUT", body: payload }),
  updatePhoto: (formData) => apiRequest("/users/photo", { method: "PUT", body: formData, isFormData: true }),
  changePassword: (payload) => apiRequest("/users/password", { method: "PUT", body: payload }),
  getSummary: () => apiRequest("/users/summary"),

  // ---- Income ----
  getIncomes: () => apiRequest("/income"),
  addIncome: (payload) => apiRequest("/income", { method: "POST", body: payload }),
  updateIncome: (id, payload) => apiRequest(`/income/${id}`, { method: "PUT", body: payload }),
  deleteIncome: (id) => apiRequest(`/income/${id}`, { method: "DELETE" }),

  // ---- Expense ----
  getExpenses: () => apiRequest("/expense"),
  addExpense: (payload) => apiRequest("/expense", { method: "POST", body: payload }),
  updateExpense: (id, payload) => apiRequest(`/expense/${id}`, { method: "PUT", body: payload }),
  deleteExpense: (id) => apiRequest(`/expense/${id}`, { method: "DELETE" }),

  // ---- Goals ----
  getGoals: (type) => apiRequest(`/goals${type ? `?type=${type}` : ""}`),
  addGoal: (payload) => apiRequest("/goals", { method: "POST", body: payload }),
  updateGoal: (id, payload) => apiRequest(`/goals/${id}`, { method: "PUT", body: payload }),
  deleteGoal: (id) => apiRequest(`/goals/${id}`, { method: "DELETE" }),
  addChecklistItem: (id, text) => apiRequest(`/goals/${id}/checklist`, { method: "POST", body: { text } }),
  toggleChecklistItem: (id, itemId) => apiRequest(`/goals/${id}/checklist/${itemId}`, { method: "PATCH" }),

  // ---- Diary ----
  getDiary: () => apiRequest("/diary"),
  addDiary: (formData) => apiRequest("/diary", { method: "POST", body: formData, isFormData: true }),
  updateDiary: (id, formData) => apiRequest(`/diary/${id}`, { method: "PUT", body: formData, isFormData: true }),
  deleteDiary: (id) => apiRequest(`/diary/${id}`, { method: "DELETE" }),

  // ---- Calendar ----
  getEvents: () => apiRequest("/calendar"),
  addEvent: (payload) => apiRequest("/calendar", { method: "POST", body: payload }),
  updateEvent: (id, payload) => apiRequest(`/calendar/${id}`, { method: "PUT", body: payload }),
  deleteEvent: (id) => apiRequest(`/calendar/${id}`, { method: "DELETE" }),
};

const ASSET_BASE_URL = "http://localhost:5000";
function resolveImg(relPath, fallback) {
  if (!relPath) return fallback;
  return relPath.startsWith("http") ? relPath : `${ASSET_BASE_URL}${relPath}`;
}
