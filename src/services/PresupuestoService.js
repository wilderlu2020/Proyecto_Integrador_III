import api from './axiosConfig';

const PresupuestoService = {
  getAll: () => api.get('/presupuestos'),
  getById: (id) => api.get(`/presupuestos/${id}`),
  create: (presupuesto) => api.post('/presupuestos', presupuesto),
  update: (id, presupuesto) => api.put(`/presupuestos/${id}`, presupuesto),
  delete: (id) => api.delete(`/presupuestos/${id}`)
};

export default PresupuestoService;
