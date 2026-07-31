import api from "./api";

export const flowsService = {
  show: (botId) => api.get(`/flows/${botId}`),
  store: (botId, payload) => api.post(`/flows/${botId}`, payload),
  update: (botId, payload) => api.put(`/flows/${botId}`, payload),
  destroy: (botId) => api.delete(`/flows/${botId}`),
  testStep: (botId, payload) =>
    api.post(`/bots/${botId}/flow-steps/test`, payload),
};
