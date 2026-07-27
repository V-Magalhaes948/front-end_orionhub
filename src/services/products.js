import api from "./api";

export const productsService = {
  list: (params) => api.get("/products", { params }),
  show: (id) => api.get(`/products/${id}`),
  create: (data) => api.post("/products", data),
  update: (id, data) => api.put(`/products/${id}`, data),
  delete: (id) => api.delete(`/products/${id}`),
  getSelectionStatus: () => api.get("/products/selection"),
  confirmSelection: (activeProductIds) =>
    api.post("/products/selection", { activeProductIds }),
};

export async function uploadProductImage(file) {
  const formData = new FormData();
  formData.append("image", file);

  const { data } = await api.post("/upload/product-image", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return data.url;
}
