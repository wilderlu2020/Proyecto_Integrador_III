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
import {
  Button,
  Modal,
  Form,
  Table,
  Container,
  Row,
  Col,
} from "react-bootstrap";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const PresupuestosPage = () => {
  const [presupuestos, setPresupuestos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [diferencias, setDiferencias] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    id: null,
    categoriaId: "",
    categoriaNombre: "",
    tipo: "",
    monto: "",
    fecha: "",
  });

  const apiUrl = "/presupuestos";

  useEffect(() => {
    fetchPresupuestos();
    fetchCategorias();
    fetchDiferencias();
  }, []);

  const fetchPresupuestos = async () => {
    try {
      const response = await api.get(apiUrl);
      setPresupuestos(response.data);
    } catch (error) {
      console.error("Error al cargar presupuestos:", error);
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

  const fetchDiferencias = async () => {
    try {
      const response = await api.get("/presupuestos/diferencias");
      setDiferencias(response.data);
    } catch (error) {
      console.error("Error al cargar diferencias:", error);
    }
  };

  // ======= FORMATOS =======
  const formatCurrency = (value) => {
    if (!value) return "";
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(value);
  };

  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString("es-CO");
  };

  // ======= FORMULARIO =======
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "categoriaId") {
      const categoriaSeleccionada = categorias.find(
        (cat) => cat.id === parseInt(value)
      );
      setFormData({
        ...formData,
        categoriaId: value,
        categoriaNombre: categoriaSeleccionada?.nombre || "",
        tipo: categoriaSeleccionada?.tipo || "",
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleMontoChange = (e) => {
    const rawValue = e.target.value.replace(/\D/g, "");
    const numericValue = parseInt(rawValue) || 0;
    setFormData({
      ...formData,
      monto: numericValue,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        categoriaId: formData.categoriaId,
        montoLimite: formData.monto,
        fecha: formData.fecha,
      };

      if (formData.id) {
        await api.put(`${apiUrl}/${formData.id}`, payload);
      } else {
        await api.post(apiUrl, payload);
      }

      setShowModal(false);
      setFormData({
        id: null,
        categoriaId: "",
        categoriaNombre: "",
        tipo: "",
        monto: "",
        fecha: "",
      });
      fetchPresupuestos();
      fetchDiferencias();
    } catch (error) {
      console.error("Error al guardar presupuesto:", error);
    }
  };

  const handleEdit = (presupuesto) => {
    setFormData({
      id: presupuesto.id,
      categoriaId: presupuesto.categoria?.id,
      categoriaNombre: presupuesto.categoria?.nombre,
      tipo: presupuesto.categoria?.tipo,
      monto: presupuesto.montoLimite,
      fecha: presupuesto.fecha ? presupuesto.fecha.split("T")[0] : "",
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("¿Seguro que deseas eliminar este presupuesto?")) {
      try {
        await api.delete(`${apiUrl}/${id}`);
        fetchPresupuestos();
        fetchDiferencias();
      } catch (error) {
        console.error("Error al eliminar presupuesto:", error);
      }
    }
  };

  // ======= SEPARAR INGRESOS Y EGRESOS =======
  const ingresos = presupuestos.filter((p) => p.categoria?.tipo === "Ingreso");
  const egresos = presupuestos.filter((p) => p.categoria?.tipo === "Egreso");

  // ======= GRÁFICOS DE BARRAS =======
  const chartIngresos = {
    labels: ingresos.map((p) => p.categoria?.nombre),
    datasets: [
      {
        label: "Presupuestado",
        data: ingresos.map((p) => p.montoLimite),
        backgroundColor: "rgba(40, 167, 69, 0.6)",
        borderColor: "#28a745",
        borderWidth: 1,
      },
      {
        label: "Gastado",
        data: ingresos.map((p) => p.gastado),
        backgroundColor: "rgba(75, 192, 192, 0.6)",
        borderColor: "#17a2b8",
        borderWidth: 1,
      },
    ],
  };

  const chartEgresos = {
    labels: egresos.map((p) => p.categoria?.nombre),
    datasets: [
      {
        label: "Presupuestado",
        data: egresos.map((p) => p.montoLimite),
        backgroundColor: "rgba(220, 53, 69, 0.6)",
        borderColor: "#dc3545",
        borderWidth: 1,
      },
      {
        label: "Gastado",
        data: egresos.map((p) => p.gastado),
        backgroundColor: "rgba(255, 159, 64, 0.6)",
        borderColor: "#ff9f40",
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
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
          <h2>Gestión de Presupuestos</h2>
        </Col>
        <Col className="text-end">
          <Button variant="primary" onClick={() => setShowModal(true)}>
            + Nuevo Presupuesto
          </Button>
        </Col>
      </Row>

      {/* TABLA INGRESOS */}
      <h5 className="mt-4 text-success">💰 Presupuestos de Ingresos</h5>
      <Table striped bordered hover responsive>
        <thead className="table-success">
          <tr>
            <th>Categoría</th>
            <th>Presupuesto</th>
            <th>Gastado</th>
            <th>Disponible</th>
            <th>Fecha</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {ingresos.map((p) => (
            <tr key={p.id}>
              <td>{p.categoria?.nombre}</td>
              <td>{formatCurrency(p.montoLimite)}</td>
              <td>{formatCurrency(p.gastado)}</td>
              <td style={{ color: "green", fontWeight: "bold" }}>
                {formatCurrency(p.disponible)}
              </td>
              <td>{formatDate(p.fecha)}</td>
              <td>
                <Button
                  variant="warning"
                  size="sm"
                  onClick={() => handleEdit(p)}
                >
                  Editar
                </Button>{" "}
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => handleDelete(p.id)}
                >
                  Eliminar
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {/* TABLA EGRESOS */}
      <h5 className="mt-5 text-danger">💸 Presupuestos de Egresos</h5>
      <Table striped bordered hover responsive>
        <thead className="table-danger">
          <tr>
            <th>Categoría</th>
            <th>Presupuesto</th>
            <th>Gastado</th>
            <th>Disponible</th>
            <th>Fecha</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {egresos.map((p) => (
            <tr key={p.id}>
              <td>{p.categoria?.nombre}</td>
              <td>{formatCurrency(p.montoLimite)}</td>
              <td>{formatCurrency(p.gastado)}</td>
              <td
                style={{
                  color: p.disponible < 0 ? "red" : "green",
                  fontWeight: "bold",
                }}
              >
                {formatCurrency(p.disponible)}
              </td>
              <td>{formatDate(p.fecha)}</td>
              <td>
                <Button
                  variant="warning"
                  size="sm"
                  onClick={() => handleEdit(p)}
                >
                  Editar
                </Button>{" "}
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => handleDelete(p.id)}
                >
                  Eliminar
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {/* GRÁFICOS */}
      <Row className="my-5">
        <Col md={6} className="text-center">
          <h6>📈 Ingresos: Presupuestado vs Gastado</h6>
          <div style={{ width: "100%", maxWidth: "500px", margin: "0 auto" }}>
            <Bar data={chartIngresos} options={chartOptions} />
          </div>
        </Col>

        <Col md={6} className="text-center">
          <h6>📉 Egresos: Presupuestado vs Gastado</h6>
          <div style={{ width: "100%", maxWidth: "500px", margin: "0 auto" }}>
            <Bar data={chartEgresos} options={chartOptions} />
          </div>
        </Col>
      </Row>

      {/* MODAL */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>
            {formData.id ? "Editar Presupuesto" : "Nuevo Presupuesto"}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Categoría</Form.Label>
              <Form.Select
                name="categoriaId"
                value={formData.categoriaId}
                onChange={handleChange}
                required
              >
                <option value="">Seleccione una categoría</option>
                <optgroup label="💰 Ingresos">
                  {categorias
                    .filter((cat) => cat.tipo?.toLowerCase() === "ingreso")
                    .map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.nombre}
                      </option>
                    ))}
                </optgroup>
                <optgroup label="💸 Egresos">
                  {categorias
                    .filter((cat) => cat.tipo?.toLowerCase() === "egreso")
                    .map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.nombre}
                      </option>
                    ))}
                </optgroup>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Monto</Form.Label>
              <Form.Control
                type="text"
                name="monto"
                value={formatCurrency(formData.monto)}
                onChange={handleMontoChange}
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

export default PresupuestosPage;
