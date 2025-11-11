import "./css/Navbar.css";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav>
      <div className="nav-container">
        {/* Logo o nombre */}
        <h1 className="nav-logo">MiSitio</h1>

        {/* Botón móvil */}
        <button
          className="nav-toggle"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

        {/* Enlaces */}
        <ul className={`nav-menu ${open ? "open" : "closed"}`}>
          <li><a href="#">Inicio</a></li>
          <li><a href="#">Servicios</a></li>
          <li><a href="#">Acerca</a></li>
          <li><a href="#">Contacto</a></li>
        </ul>
      </div>
    </nav>
  );
}