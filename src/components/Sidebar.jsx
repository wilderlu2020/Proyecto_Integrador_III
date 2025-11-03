import React from "react";
import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation(); // Para resaltar la ruta activa

  const menuItems = [
    { path: "/dashboard", label: "📊 Dashboard" },
    { path: "/categorias", label: "🗂 Categorías" },
    { path: "/presupuestos", label: "💰 Presupuestos" },
    { path: "/transacciones", label: "💵 Transacciones" },
  ];

  return (
    <div
      className="d-flex flex-column bg-light p-3 shadow-sm"
      style={{ width: "240px", minHeight: "100vh" }}
    >
      <h4 className="text-primary mb-4 text-center fw-bold">Menú Principal</h4>
      <ul className="nav nav-pills flex-column mb-auto">
        {menuItems.map((item) => (
          <li className="nav-item mb-2" key={item.path}>
            <Link
              to={item.path}
              className={`nav-link d-flex align-items-center ${
                location.pathname === item.path
                  ? "active bg-primary text-white"
                  : "text-dark"
              }`}
              style={{ borderRadius: "10px", padding: "10px" }}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;
