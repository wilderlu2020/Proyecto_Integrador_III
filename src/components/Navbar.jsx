import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthService from "../services/AuthService";

const Navbar = () => {
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState("Usuario");

  // Cargar información del usuario autenticado
  useEffect(() => {
    try {
      const token = AuthService.getToken();
      if (!token) return;

      // 🔍 Si el backend incluye info del usuario en el JWT, puedes decodificarlo
      const payload = JSON.parse(atob(token.split(".")[1]));
      setUsuario(payload.nombre || payload.sub || "Usuario");
    } catch (error) {
      console.warn("No se pudo decodificar el token:", error);
    }
  }, []);

  // Cerrar sesión
  const handleLogout = () => {
    if (window.confirm("¿Seguro que deseas cerrar sesión?")) {
      AuthService.logout();
      navigate("/");
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
      <div className="container-fluid">
        {/* Nombre del programa */}
        <Link className="navbar-brand fw-bold text-uppercase" to="/">
          💼 Finanzas Personales
        </Link>

        {/* Botón responsive */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

       

          {/* Sección derecha: usuario y logout */}
          <div className="d-flex align-items-center text-white">
            <span className="me-3">
              👋 Hola, <strong>{usuario}</strong>
            </span>
            <button
              className="btn btn-outline-light btn-sm"
              onClick={handleLogout}
            >
              Cerrar sesión
            </button>
          </div>
        </div>
    </nav>
  );
};

export default Navbar;

