import "./css/footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Sección de información */}
        <div className="footer-info">
          <h2>MiSitio</h2>
          <p>
            Creado con ❤️ usando React.  
            Tu espacio para aprender, crear y compartir.
          </p>
        </div>

        {/* Sección de enlaces */}
        <div className="footer-links">
          <h3>Enlaces útiles</h3>
          <ul>
            <li><a href="#">Inicio</a></li>
            <li><a href="#">Servicios</a></li>
            <li><a href="#">Acerca</a></li>
            <li><a href="#">Contacto</a></li>
          </ul>
        </div>

        {/* Sección de redes sociales */}
        <div className="footer-social">
          <h3>Síguenos</h3>
          <div className="social-icons">
            <a href="#" className="facebook">🌐</a>
            <a href="#" className="twitter">🐦</a>
            <a href="#" className="instagram">📸</a>
          </div>
        </div>
      </div>

      {/* Pie de página inferior */}
      <div className="footer-bottom">
        <p>&copy; 2025 MiSitio. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
