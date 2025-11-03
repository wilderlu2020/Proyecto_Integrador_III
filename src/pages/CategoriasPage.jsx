import React, { useEffect, useState } from "react";
import api from "../services/axiosConfig";
import { Chart, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";
import { Button, Modal, Form, Table, Container, Row, Col, Card } from "react-bootstrap";

Chart.register(ArcElement, Tooltip, Legend);

const CategoriasPage = () => {
  const [categorias, setCategorias] = useState([]);
  const [transacciones, setTransacciones] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    id: null,
    nombre: "",
    tipo: "",
  });

  const apiCategorias = "/categorias";
  const apiTransacciones = "/transacciones"; // Ajusta si tu endpoint es diferente

  // 🟢 Cargar datos iniciales y actualizar periódicamente
  useEffect(() => {
    fetchCategorias();
    fetchTransacciones();

    const interval = setInterval(() => {
      fetchCategorias();
      fetchTransacciones();
    }, 10000); // Cada 10 segundos

    return () => clearInterval(interval); // Limpieza
  }, []);

  const fetchCategorias = async () => {
    try {
      const response = await api.get(apiCategorias);
      const data = Array.isArray(response.data)
        ? response.data
        : response.data.content || [];
      setCategorias(data);
    } catch (error) {
      console.error("Error al cargar categorías:", error);
      setCategorias([]);
    }
  };

  const fetchTransacciones = async () => {
    try {
      const response = await api.get(apiTransacciones);
      setTransacciones(response.data);
    } catch (error) {
      console.error("Error al cargar transacciones:", error);
      setTransacciones([]);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (formData.id) {
        await api.put(`${apiCategorias}/${formData.id}`, formData);
      } else {
        await api.post(apiCategorias, formData);
      }
      setShowModal(false);
      setFormData({ id: null, nombre: "", tipo: "" });
      fetchCategorias();
    } catch (error) {
      console.error("Error al guardar categoría:", error);
    }
  };

  const handleEdit = (categoria) => {
    setFormData(categoria);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("¿Seguro que deseas eliminar esta categoría?")) {
      await api.delete(`${apiCategorias}/${id}`);
      fetchCategorias();
    }
  };

  // 🧩 Filtrar categorías por tipo
  const ingresos = categorias.filter((c) => c.tipo === "Ingreso");
  const egresos = categorias.filter((c) => c.tipo === "Egreso");

  // 💰 Calcular totales por categoría desde las transacciones
  const getValoresPorCategoria = (tipo) => {
    const filtradas = transacciones.filter((t) => t.tipo === tipo);
    const valores = {};
    filtradas.forEach((t) => {
      if (t.categoria && t.categoria.nombre) {
        valores[t.categoria.nombre] =
          (valores[t.categoria.nombre] || 0) + (t.monto || 0);
      }
    });
    return valores;
  };

  const valoresIngresos = getValoresPorCategoria("Ingreso");
  const valoresEgresos = getValoresPorCategoria("Egreso");

  // 🎨 Preparar datos para los gráficos
  const chartIngresos = {
    labels: Object.keys(valoresIngresos),
    datasets: [
      {
        label: "Ingresos",
        data: Object.values(valoresIngresos),
        backgroundColor: ["#28a745", "#20c997", "#17a2b8", "#6f42c1", "#198754"],
      },
    ],
  };

  const chartEgresos = {
    labels: Object.keys(valoresEgresos),
    datasets: [
      {
        label: "Egresos",
        data: Object.values(valoresEgresos),
        backgroundColor: ["#dc3545", "#fd7e14", "#ffc107", "#ff4d4f", "#d63384"],
      },
    ],
  };

  return (
    <Container className="mt-4">
      <Row className="mb-4 align-items-center">
        <Col>
          <h2>Gestión de Categorías</h2>
        </Col>
        <Col className="text-end">
          <Button variant="primary" onClick={() => setShowModal(true)}>
            + Nueva Categoría
          </Button>
        </Col>
      </Row>

      {/* TABLAS */}
      <Row>
        <Col md={6}>
          <Card className="mb-4 shadow-sm">
            <Card.Header className="bg-success text-white">
              Categorías de Ingreso
            </Card.Header>
            <Card.Body>
              <Table striped bordered hover responsive>
                <thead className="table-light">
                  <tr>
                    <th>Nombre</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {ingresos.map((cat) => (
                    <tr key={cat.id}>
                      <td>{cat.nombre}</td>
                      <td>
                        <Button
                          variant="warning"
                          size="sm"
                          onClick={() => handleEdit(cat)}
                        >
                          Editar
                        </Button>{" "}
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => handleDelete(cat.id)}
                        >
                          Eliminar
                        </Button>
                      </td>
                    </tr>
                  ))}
                  {ingresos.length === 0 && (
                    <tr>
                      <td colSpan="2" className="text-center text-muted">
                        No hay categorías de ingreso registradas.
                      </td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6}>
          <Card className="mb-4 shadow-sm">
            <Card.Header className="bg-danger text-white">
              Categorías de Egreso
            </Card.Header>
            <Card.Body>
              <Table striped bordered hover responsive>
                <thead className="table-light">
                  <tr>
                    <th>Nombre</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {egresos.map((cat) => (
                    <tr key={cat.id}>
                      <td>{cat.nombre}</td>
                      <td>
                        <Button
                          variant="warning"
                          size="sm"
                          onClick={() => handleEdit(cat)}
                        >
                          Editar
                        </Button>{" "}
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => handleDelete(cat.id)}
                        >
                          Eliminar
                        </Button>
                      </td>
                    </tr>
                  ))}
                  {egresos.length === 0 && (
                    <tr>
                      <td colSpan="2" className="text-center text-muted">
                        No hay categorías de egreso registradas.
                      </td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* GRÁFICOS */}
      <Row className="my-5 text-center">
        <Col md={6}>
          <h5 className="mb-3 text-success">Distribución de Ingresos</h5>
          <div style={{ width: "350px", margin: "0 auto" }}>
            {Object.keys(valoresIngresos).length > 0 ? (
              <Doughnut data={chartIngresos} />
            ) : (
              <p className="text-muted">No hay datos disponibles.</p>
            )}
          </div>
        </Col>

        <Col md={6}>
          <h5 className="mb-3 text-danger">Distribución de Egresos</h5>
          <div style={{ width: "350px", margin: "0 auto" }}>
            {Object.keys(valoresEgresos).length > 0 ? (
              <Doughnut data={chartEgresos} />
            ) : (
              <p className="text-muted">No hay datos disponibles.</p>
            )}
          </div>
        </Col>
      </Row>

      {/* MODAL */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>
            {formData.id ? "Editar Categoría" : "Nueva Categoría"}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Nombre</Form.Label>
              <Form.Control
                type="text"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Tipo</Form.Label>
              <Form.Select
                name="tipo"
                value={formData.tipo}
                onChange={handleChange}
                required
              >
                <option value="">Selecciona un tipo</option>
                <option value="Ingreso">Ingreso</option>
                <option value="Egreso">Egreso</option>
              </Form.Select>
            </Form.Group>

            <div className="text-end">
              <Button variant="secondary" onClick={() => setShowModal(false)}>
                Cancelar
              </Button>{" "}
              <Button variant="success" type="submit">
                Guardar
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default CategoriasPage;
