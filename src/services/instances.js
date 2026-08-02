import api from "./api";

export const instancesService = {
  list: () => api.get("/instances"),
  create: (data) => api.post("/instances", data),
  delete: (id) => api.delete(`/instances/${id}`),
  qrcode: (id) => api.get(`/instances/${id}/qrcode`),
  status: (id) => api.get(`/instances/${id}/status`),
  getSelectionStatus: () => api.get("/instances/selection"),
  confirmSelection: (activeInstanceIds) =>
    api.post("/instances/selection", { activeInstanceIds }),
};
