import api from "./api";

export const messagesService = {
  list: (conversationId) =>
    api.get(`/conversations/${conversationId}/messages`),
  send: (conversationId, data) =>
    api.post(`/conversations/${conversationId}/messages`, data),
};
