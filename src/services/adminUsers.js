import api from "./api.js";

export const adminUserService = {
  list: (params) => api.get("/admin/users", { params }),
  show: (userId) => api.get(`/admin/users/${userId}`),
  updatePlan: (userId, data) => api.patch(`/admin/users/${userId}/plan`, data),
  updateStatus: (userId, data) =>
    api.patch(`/admin/users/${userId}/status`, data),
  destroy: (userId) => api.delete(`/admin/users/${userId}`),
};
