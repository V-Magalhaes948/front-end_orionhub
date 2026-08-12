import api from "./api";

export const notificationsService = {
  list: (unread) => api.get("/notifications", { params: { unread } }),
  markAllRead: () => api.post("/notifications/mark-read"),
};
