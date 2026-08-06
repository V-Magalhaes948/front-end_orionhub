import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3001",
});

// Injeta o token em toda requisição
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

function forceLogoutRedirect() {
  localStorage.removeItem("token");
  localStorage.removeItem("refreshToken");
  window.location.href = "/login";
}

// Tenta refresh quando recebe 401
let isRefreshing = false;
let queue = [];

function processQueue(error, token = null) {
  queue.forEach((p) => (error ? p.reject(error) : p.resolve(token)));
  queue = [];
}

api.interceptors.response.use(
  (response) => {
    if (response.data?.forceLogout) {
      forceLogoutRedirect();
    }
    return response;
  },
  async (error) => {
    const original = error.config;

    if (error.response?.status !== 401 || original._retry) {
      return Promise.reject(error);
    }

    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        queue.push({
          resolve: (token) => {
            original.headers.Authorization = `Bearer ${token}`;
            resolve(api(original));
          },
          reject,
        });
      });
    }

    original._retry = true;
    isRefreshing = true;

    try {
      const refreshToken = localStorage.getItem("refreshToken");
      if (!refreshToken) throw new Error("No refresh token");

      const { data } = await axios.post(
        `${import.meta.env.VITE_API_URL || "http://localhost:3001"}/auth/refresh`,
        { refreshToken },
      );

      localStorage.setItem("token", data.token);
      localStorage.setItem("refreshToken", data.refreshToken);

      api.defaults.headers.Authorization = `Bearer ${data.token}`;
      original.headers.Authorization = `Bearer ${data.token}`;

      processQueue(null, data.token);
      return api(original);
    } catch (err) {
      processQueue(err, null);
      forceLogoutRedirect();
      return Promise.reject(err);
    } finally {
      isRefreshing = false;
    }
  },
);

export default api;
