import api from "./axiosConfig";

const UsuarioService = {
  getAll: () => api.get("/usuarios"),
  getById: (id) => api.get(`/usuarios/${id}`),
  create: (usuario) => api.post("/usuarios", usuario),
  update: (id, usuario) => api.put(`/usuarios/${id}`, usuario),
  delete: (id) => api.delete(`/usuarios/${id}`)
};

export default UsuarioService;

