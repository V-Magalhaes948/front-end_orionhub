import api from "./api";

export const flowsService = {
  show: (botId) => api.get(`/flows/${botId}`),
  store: (botId, steps) => api.post(`/flows/${botId}`, { steps }),
  update: (botId, steps) => api.put(`/flows/${botId}`, { steps }),
  destroy: (botId) => api.delete(`/flows/${botId}`),
  testStep: (botId, payload) =>
    api.post(`/bots/${botId}/flow-steps/test`, payload),
};
