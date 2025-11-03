import React from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";

const DashboardLayout = () => {
  return (
    <div className="d-flex flex-column vh-100">
      {/* Navbar superior */}
      <Navbar />

      {/* Contenedor principal (Sidebar + contenido) */}
      <div className="d-flex flex-grow-1">
        {/* Sidebar lateral */}
        <Sidebar />

        {/* Contenido dinámico de cada página */}
        <main
          className="flex-grow-1 p-4 d-flex flex-column"
          style={{
            backgroundColor: "#f8f9fa",
            overflowY: "auto",
          }}
        >
          <div className="flex-grow-1">
            <Outlet />
          </div>
          {/* Footer al final del contenido */}
          <Footer />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
