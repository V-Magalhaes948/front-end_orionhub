import api from "./api";

export const dashboardService = {
  stats: () => api.get("/users/me"),
  instances: () => api.get("/instances"),
  conversations: () => api.get("/conversations?status=open&limit=5"),
  products: () => api.get("/products/recent"),
};
