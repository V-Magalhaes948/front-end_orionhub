import api from "./api";

export const promptTemplatesService = {
  list: () => api.get("/prompt-templates"),
};
