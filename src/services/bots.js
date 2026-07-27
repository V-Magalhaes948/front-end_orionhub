import api from "./api";

export const botsService = {
  list: () => api.get("/bots"),
  create: (data) => api.post("/bots", data),
  update: (id, data) => api.put(`/bots/${id}`, data),
  delete: (id) => api.delete(`/bots/${id}`),
};
