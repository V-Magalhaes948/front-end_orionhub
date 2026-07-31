import api from "./api";

export const conversationsService = {
  list: (botId, status) =>
    api.get(`/conversations`, { params: { botId, status } }),
  show: (id) => api.get(`/conversations/${id}`),
  close: (id) => api.patch(`/conversations/${id}`, { status: "closed" }),
  resume: (id) => api.patch(`/conversations/${id}/resume`),
};
