import React, { useEffect, useState } from "react";
import api from "../services/axiosConfig";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import { Button, Modal, Form, Table, Container, Row, Col } from "react-bootstrap";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const TransaccionesPage = () => {
  const [transacciones, setTransacciones] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    id: null,
    tipo: "Ingreso",
    descripcion: "",
    monto: "",
    fecha: "",
    categoriaId: "",
  });

  const apiUrl = "/transacciones";

  useEffect(() => {
    fetchTransacciones();
    fetchCategorias();
  }, []);

  const fetchTransacciones = async () => {
    try {
      const response = await api.get(apiUrl);
      setTransacciones(response.data);
    } catch (error) {
      console.error("Error al cargar transacciones:", error);
    }
  };

  const fetchCategorias = async () => {
    try {
      const response = await api.get("/categorias");
      setCategorias(response.data);
    } catch (error) {
      console.error("Error al cargar categorías:", error);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("es-CO", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  const formatCurrency = (value) => {
    if (!value) return "";
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(value);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "categoriaId") {
      const selectedCategoria = categorias.find(
        (cat) => cat.id === parseInt(value)
      );

      setFormData({
        ...formData,
        categoriaId: value,
        tipo: selectedCategoria ? selectedCategoria.tipo : "",
      });
    } else if (name === "monto") {
      const cleanValue = value.replace(/[^\d]/g, "");
      setFormData({
        ...formData,
        monto: cleanValue ? parseInt(cleanValue) : "",
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (formData.id) {
        await api.put(`${apiUrl}/${formData.id}`, formData);
      } else {
        await api.post(apiUrl, formData);
      }
      setShowModal(false);
      setFormData({
        id: null,
        tipo: "Ingreso",
        descripcion: "",
        monto: "",
        fecha: "",
        categoriaId: "",
      });
      fetchTransacciones();
    } catch (error) {
      console.error("Error al guardar transacción:", error);
    }
  };

  const handleEdit = (transaccion) => {
    setFormData(transaccion);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("¿Seguro que deseas eliminar esta transacción?")) {
      try {
        await api.delete(`${apiUrl}/${id}`);
        fetchTransacciones();
      } catch (error) {
        console.error("Error al eliminar transacción:", error);
      }
    }
  };

  // 🔹 Separar ingresos y egresos
  const ingresos = transacciones.filter((t) => t.tipo === "Ingreso");
  const egresos = transacciones.filter((t) => t.tipo === "Egreso");

  const totalIngresos = ingresos.reduce((acc, t) => acc + t.monto, 0);
  const totalEgresos = egresos.reduce((acc, t) => acc + t.monto, 0);

  // 🔹 Gráfico mejorado
  const chartData = {
    labels: ["Ingresos", "Egresos"],
    datasets: [
      {
        label: "Monto total ($)",
        data: [totalIngresos, totalEgresos],
        backgroundColor: ["rgba(40, 167, 69, 0.8)", "rgba(220, 53, 69, 0.8)"],
        borderColor: ["#28a745", "#dc3545"],
        borderWidth: 2,
        borderRadius: 10,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      tooltip: {
        callbacks: {
          label: (context) =>
            ` ${formatCurrency(context.parsed.y)}`,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (value) =>
            new Intl.NumberFormat("es-CO", {
              style: "currency",
              currency: "COP",
              minimumFractionDigits: 0,
            }).format(value),
        },
      },
    },
  };

  return (
    <Container className="mt-4">
      <Row className="mb-4">
        <Col>
          <h2>Gestión de Transacciones</h2>
        </Col>
        <Col className="text-end">
          <Button variant="primary" onClick={() => setShowModal(true)}>
            + Nueva Transacción
          </Button>
        </Col>
      </Row>

      {/* Tabla de Ingresos */}
      <h5 className="mt-4 text-success">💰 Ingresos</h5>
      <Table striped bordered hover responsive>
        <thead className="table-success">
          <tr>
            <th>Tipo</th>
            <th>Descripción</th>
            <th>Monto</th>
            <th>Fecha</th>
            <th>Categoría</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {ingresos.map((t) => (
            <tr key={t.id}>
              <td>{t.tipo}</td>
              <td>{t.descripcion}</td>
              <td>{formatCurrency(t.monto)}</td>
              <td>{formatDate(t.fecha)}</td>
              <td>{t.categoria?.nombre || "Sin categoría"}</td>
              <td>
                <Button variant="warning" size="sm" onClick={() => handleEdit(t)}>
                  Editar
                </Button>{" "}
                <Button variant="danger" size="sm" onClick={() => handleDelete(t.id)}>
                  Eliminar
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {/* Tabla de Egresos */}
      <h5 className="mt-4 text-danger">💸 Egresos</h5>
      <Table striped bordered hover responsive>
        <thead className="table-danger">
          <tr>
            <th>Tipo</th>
            <th>Descripción</th>
            <th>Monto</th>
            <th>Fecha</th>
            <th>Categoría</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {egresos.map((t) => (
            <tr key={t.id}>
              <td>{t.tipo}</td>
              <td>{t.descripcion}</td>
              <td>{formatCurrency(t.monto)}</td>
              <td>{formatDate(t.fecha)}</td>
              <td>{t.categoria?.nombre || "Sin categoría"}</td>
              <td>
                <Button variant="warning" size="sm" onClick={() => handleEdit(t)}>
                  Editar
                </Button>{" "}
                <Button variant="danger" size="sm" onClick={() => handleDelete(t.id)}>
                  Eliminar
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {/* Gráfico */}
      <div className="my-5">
        <h5 className="text-center mb-3">📊 Resumen de Ingresos y Egresos</h5>
        <div style={{ width: "500px", margin: "0 auto" }}>
          <Bar data={chartData} options={chartOptions} />
        </div>
      </div>

      {/* Modal de formulario */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>
            {formData.id ? "Editar Transacción" : "Nueva Transacción"}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Categoría</Form.Label>
              <Form.Select
                name="categoriaId"
                value={formData.categoriaId || ""}
                onChange={handleChange}
                required
              >
                <option value="">Seleccione una categoría</option>
                <optgroup label="💰 Ingresos">
                  {categorias
                    .filter((cat) => cat.tipo?.toLowerCase() === "ingreso")
                    .sort((a, b) => a.nombre.localeCompare(b.nombre))
                    .map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.nombre}
                      </option>
                    ))}
                </optgroup>
                <optgroup label="💸 Egresos">
                  {categorias
                    .filter((cat) => cat.tipo?.toLowerCase() === "egreso")
                    .sort((a, b) => a.nombre.localeCompare(b.nombre))
                    .map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.nombre}
                      </option>
                    ))}
                </optgroup>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Tipo</Form.Label>
              <Form.Control
                type="text"
                name="tipo"
                value={formData.tipo}
                readOnly
                disabled
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Descripción</Form.Label>
              <Form.Control
                type="text"
                name="descripcion"
                value={formData.descripcion}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Monto</Form.Label>
              <Form.Control
                type="text"
                name="monto"
                value={formatCurrency(formData.monto)}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Fecha</Form.Label>
              <Form.Control
                type="date"
                name="fecha"
                value={formData.fecha}
                onChange={handleChange}
                required
              />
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

export default TransaccionesPage;
