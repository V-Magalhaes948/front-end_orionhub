import api from "./api";

export const storefrontService = {
  me: () => api.get("/v1/stores/me"),
  checkSlug: (slug) => api.get(`/v1/stores/check-slug/${slug}`),
  create: (slug) => api.post("/v1/stores", { slug }),
};
