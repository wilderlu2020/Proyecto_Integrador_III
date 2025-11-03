import api from './axiosConfig';

const TransaccionService = {
  getAll: () => api.get('/transacciones'),
  getById: (id) => api.get(`/transacciones/${id}`),
  create: (trasanccion) => api.post('/transacciones', trasanccion),
  update: (id, trasanccion) => api.put(`/transacciones/${id}`, trasanccion),
  delete: (id) => api.delete(`/transacciones/${id}`)
};

export default TransaccionService;
