import api from "./api";

export const dashboardService = {
  stats: () => api.get("/users/me"),
  instances: () => api.get("/instances"),
  conversations: () => api.get("/conversations?status=open"),
  products: () => api.get("/products/recent"),
};
