import { Phone, Wrench } from "lucide-react";
import "./Header.css";

export default function Header() {
  return (
    <nav className="header">
      <div className="header-container">
        <div className="header-content">
          <div className="header-logo">
            <div className="header-logo-icon">
              <Wrench />
            </div>
            <span className="header-logo-text">Drenajes del Caribe</span>
          </div>
          <div className="header-nav">
            <a href="#servicios" className="header-nav-link">Servicios</a>
            <a href="#nosotros" className="header-nav-link">Nosotros</a>
            <a href="#contacto" className="header-nav-link">Contacto</a>
          </div>
          <button className="header-cta-button">
            <Phone className="header-cta-icon" />
            Llamar Ahora
          </button>
        </div>
      </div>
    </nav>
  );
}
