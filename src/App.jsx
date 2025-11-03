import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";
import DashboardPage from "./pages/DashboardPage";
import CategoriasPage from "./pages/CategoriasPage";
import PresupuestosPage from "./pages/PresupuestosPage";
import TransaccionesPage from "./pages/TransaccionesPage";
import UsuariosPage from "./pages/UsuariosPage"; 
import "./App.css";

// Ruta privada: protege las páginas si no hay token
const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/" replace />;
};

function App() {
  const token = localStorage.getItem("token");

  return (
    <Router>
      {/* Estructura general de la aplicación */}
      <div className="d-flex flex-column min-vh-100">
        <Routes>
          {/* Página pública (Login/Registro) */}
          <Route
            path="/"
            element={
              <>
                <UsuariosPage />
                {!token && <Footer />} {/* Footer solo visible en login */}
              </>
            }
          />

          {/* Rutas privadas (requieren autenticación) */}
          <Route
            path="/*"
            element={
              <PrivateRoute>
                <div className="d-flex flex-column vh-100">
                  {/* Navbar superior */}
                  <Navbar />

                  {/* Cuerpo principal */}
                  <div className="d-flex flex-grow-1">
                    <Sidebar />

                    <div className="flex-grow-1 p-4 overflow-auto">
                      <Routes>
                        <Route path="/" element={<DashboardPage />} />
                        <Route path="/dashboard" element={<DashboardPage/>}/>
                        <Route path="/categorias" element={<CategoriasPage />} />
                        <Route path="/presupuestos" element={<PresupuestosPage />} />
                        <Route path="/transacciones" element={<TransaccionesPage />} />
                      </Routes>
                    </div>
                  </div>

                  {/* Footer visible solo en rutas privadas */}
                  <Footer />
                </div>
              </PrivateRoute>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
