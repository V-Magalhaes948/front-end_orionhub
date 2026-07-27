import api from "./api.js";

export const plansService = {
  list: () => api.get("/plans"),
};
