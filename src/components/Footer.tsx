import { Wrench } from "lucide-react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <div className="footer-brand-icon">
                <Wrench />
              </div>
              <span className="footer-brand-text">Drenajes del Caribe</span>
            </div>
            <p className="footer-description">
              Tu solución confiable para todos los problemas de drenaje en la Riviera Maya.
              Servicio profesional y garantizado.
            </p>
          </div>

          <div>
            <h3 className="footer-section-title">Servicios</h3>
            <ul className="footer-list">
              <li className="footer-list-item">Limpieza de Drenajes</li>
              <li className="footer-list-item">Destape de Coladeras</li>
              <li className="footer-list-item">Destape de Escusados</li>
              <li className="footer-list-item">Destape de Registros</li>
              <li className="footer-list-item">Drenajes Pluviales</li>
              <li className="footer-list-item">Servicio de Emergencia</li>
            </ul>
          </div>

          <div>
            <h3 className="footer-section-title">Contacto</h3>
            <ul className="footer-list">
              <li className="footer-list-item">+52 (998) 389-4562</li>
              <li className="footer-list-item">+52 (984) 453-1931</li>
              <li className="footer-list-item">info@drenajesdelcaribe.com</li>
              <li className="footer-list-item">Riviera Maya, Q. Roo</li>
            </ul>
          </div>

          <div>
            <h3 className="footer-section-title">Cobertura</h3>
            <ul className="footer-list">
              <li className="footer-list-item">Cancún</li>
              <li className="footer-list-item">Playa del Carmen</li>
              <li className="footer-list-item">Tulum</li>
              <li className="footer-list-item">Servicio 24/7</li>
              <li className="footer-list-item">Emergencias</li>
              <li className="footer-list-item">Garantía 6 meses</li>
            </ul>
          </div>
        </div>

        <div className="footer-divider">
          <p>&copy; 2024 Drenajes del Caribe. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
