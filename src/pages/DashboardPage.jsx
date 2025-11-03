import React, { useEffect, useState } from "react";
import { Card, Row, Col, Container } from "react-bootstrap";
import { Pie, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
} from "chart.js";
import TransaccionService from "../services/TransaccionService";

// Registrar componentes de Chart.js
ChartJS.register(ArcElement, Tooltip, Legend, BarElement, CategoryScale, LinearScale);

const DashboardPage = () => {
  const [transacciones, setTransacciones] = useState([]);
  const [ingresos, setIngresos] = useState(0);
  const [egresos, setEgresos] = useState(0);

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      const transRes = await TransaccionService.getAll();
      setTransacciones(transRes.data);

      const totalIngresos = transRes.data
        .filter((t) => t.tipo === "Ingreso")
        .reduce((sum, t) => sum + Number(t.monto), 0);

      const totalEgresos = transRes.data
        .filter((t) => t.tipo === "Egreso")
        .reduce((sum, t) => sum + Number(t.monto), 0);

      setIngresos(totalIngresos);
      setEgresos(totalEgresos);
    } catch (error) {
      console.error("Error cargando datos del dashboard:", error);
    }
  };

  // === Distribución Financiera ===
  const dataPie = {
    labels: ["Ingresos", "Egresos"],
    datasets: [
      {
        data: [ingresos, egresos],
        backgroundColor: ["#198754", "#dc3545"],
        hoverBackgroundColor: ["#157347", "#bb2d3b"],
      },
    ],
  };

  // === Evolución mensual por tipo ===
  const meses = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
  const ingresosPorMes = new Array(12).fill(0);
  const egresosPorMes = new Array(12).fill(0);

  transacciones.forEach((t) => {
    const mes = new Date(t.fecha).getMonth();
    if (t.tipo === "Ingreso") ingresosPorMes[mes] += Number(t.monto);
    if (t.tipo === "Egreso") egresosPorMes[mes] += Number(t.monto);
  });

  const dataEvolucion = {
    labels: meses,
    datasets: [
      {
        label: "Ingresos",
        data: ingresosPorMes,
        backgroundColor: "#198754",
      },
      {
        label: "Egresos",
        data: egresosPorMes,
        backgroundColor: "#dc3545",
      },
    ],
  };

  // === Valores por Categoría ===
  const categorias = [...new Set(transacciones.map((t) => t.categoria?.nombre || "Sin categoría"))];

  const ingresosPorCategoria = categorias.map((cat) =>
    transacciones
      .filter((t) => t.tipo === "Ingreso" && (t.categoria?.nombre || "Sin categoría") === cat)
      .reduce((sum, t) => sum + Number(t.monto), 0)
  );

  const egresosPorCategoria = categorias.map((cat) =>
    transacciones
      .filter((t) => t.tipo === "Egreso" && (t.categoria?.nombre || "Sin categoría") === cat)
      .reduce((sum, t) => sum + Number(t.monto), 0)
  );

  const dataCategoria = {
    labels: categorias,
    datasets: [
      {
        label: "Ingresos",
        data: ingresosPorCategoria,
        backgroundColor: "#0d6efd",
      },
      {
        label: "Egresos",
        data: egresosPorCategoria,
        backgroundColor: "#ffc107",
      },
    ],
  };

  return (
    <Container className="mt-4">
      <h2 className="text-center mb-4">Dashboard Financiero</h2>

      <Row className="mb-4">
        <Col md={6}>
          <Card className="p-3 shadow-sm">
            <h5 className="text-center mb-3">Distribución Financiera</h5>
            <Pie data={dataPie} />
            <div className="text-center mt-3">
              <strong>Ingresos:</strong> ${ingresos.toLocaleString()} <br />
              <strong>Egresos:</strong> ${egresos.toLocaleString()} <br />
              <strong>Balance:</strong>{" "}
              <span className={ingresos - egresos >= 0 ? "text-success" : "text-danger"}>
                ${ (ingresos - egresos).toLocaleString() }
              </span>
            </div>
          </Card>
        </Col>

        <Col md={6}>
          <Card className="p-3 shadow-sm">
            <h5 className="text-center mb-3">Evolución Mensual (Ingresos vs Egresos)</h5>
            <Bar data={dataEvolucion} />
          </Card>
        </Col>
      </Row>

      <Row>
        <Col md={12}>
          <Card className="p-3 shadow-sm">
            <h5 className="text-center mb-3">Valores por Categoría (Ingresos y Egresos)</h5>
            <Bar data={dataCategoria} />
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default DashboardPage;
