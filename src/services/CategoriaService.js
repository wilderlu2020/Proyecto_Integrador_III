import api from "./axiosConfig";

const CategoriaService = {
  getAll: () => api.get("/categorias"),
  getById: (id) => api.get(`/categorias/${id}`),
  create: (categoria) => api.post("/categorias", categoria),
  update: (id, categoria) => api.put(`/categorias/${id}`, categoria),
  delete: (id) => api.delete(`/categorias/${id}`)
};

export default CategoriaService;

