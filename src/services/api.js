import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

// Access token em memória — nunca em localStorage (evita roubo via XSS).
// Refresh token não passa mais pelo JS: fica em cookie httpOnly, o
// browser manda automaticamente com withCredentials.
let accessToken = null;

export function setAccessToken(token) {
  accessToken = token;
}

const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true, // ESSENCIAL: envia/recebe o cookie de refresh
});

// Injeta o token em toda requisição
api.interceptors.request.use((config) => {
  if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;
  return config;
});

function forceLogoutRedirect() {
  setAccessToken(null);
  // Evita reload em loop se já estiver na tela de login
  if (window.location.pathname !== "/login") {
    window.location.href = "/login";
  }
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

    // Nunca tenta "refresh do refresh" — um 401 em /auth/refresh ou
    // /auth/login significa que não há sessão válida, ponto final.
    const isAuthEndpoint =
      original?.url?.includes("/auth/refresh") ||
      original?.url?.includes("/auth/login");

    if (error.response?.status !== 401 || original._retry || isAuthEndpoint) {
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
      // Sem body: o refresh token vai no cookie httpOnly, não no JS
      const { data } = await axios.post(
        `${BASE_URL}/auth/refresh`,
        {},
        { withCredentials: true },
      );

      setAccessToken(data.token);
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
