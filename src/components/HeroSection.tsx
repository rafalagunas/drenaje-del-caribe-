import { Phone, CheckCircle, Star, Clock, Shield } from "lucide-react";
import "./HeroSection.css";

export default function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-container">
        <div className="hero-grid">
          <div className="hero-content">
            <div className="hero-badge">
              <Clock className="hero-badge-icon" />
              Servicio 24/7 Disponible
            </div>
            
            <h1 className="hero-title">
              Expertos en
              <span className="hero-title-highlight"> Destape de Tuberías</span>
            </h1>
            
            <p className="hero-description">
              Soluciones profesionales para drenajes pluviales y sanitarios en 
              <strong> Cancún, Playa del Carmen y Tulum.</strong> 
              Utilizamos tecnología avanzada sin romper, con garantía de 6 meses.
            </p>
            
            <div className="hero-buttons">
              <button className="hero-button-primary">
                <Phone className="hero-button-icon" />
                Emergencia 24/7
              </button>
              <button className="hero-button-secondary">
                Ver Servicios
              </button>
            </div>
            
            <div className="hero-rating">
              <div className="hero-stars">
                <Star className="hero-star" />
                <Star className="hero-star" />
                <Star className="hero-star" />
                <Star className="hero-star" />
                <Star className="hero-star" />
              </div>
              <span className="hero-rating-text">4.9/5 • 200+ clientes satisfechos</span>
            </div>
          </div>
          
          <div className="hero-visual">
            <div className="hero-card">
              <div className="hero-card-header">
                <div className="hero-card-icon">
                  <Shield className="hero-card-icon-svg" />
                </div>
                <div className="hero-card-title">
                  <h3>Drenajes del Caribe</h3>
                  <p>Especialistas Certificados</p>
                </div>
              </div>
              
              <div className="hero-features">
                <div className="hero-feature">
                  <CheckCircle className="hero-feature-icon" />
                  <span>Técnicos certificados</span>
                </div>
                <div className="hero-feature">
                  <CheckCircle className="hero-feature-icon" />
                  <span>Máquinas de alta presión</span>
                </div>
                <div className="hero-feature">
                  <CheckCircle className="hero-feature-icon" />
                  <span>Garantía de 6 meses</span>
                </div>
                <div className="hero-feature">
                  <CheckCircle className="hero-feature-icon" />
                  <span>Respuesta en 30 minutos</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
