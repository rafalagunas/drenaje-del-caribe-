import { Shield, Wrench, Users, Award, Clock, CheckCircle } from "lucide-react";
import "./WhyChooseUsSection.css";

export default function WhyChooseUsSection() {
  return (
    <section className="why-choose-section">
      <div className="why-choose-container">
        <div className="why-choose-header">
          <h2 className="why-choose-title">
            ¿Por Qué Elegir Drenajes del Caribe?
          </h2>
          <p className="why-choose-description">
            Más de 10 años de experiencia respaldando nuestro trabajo en la Riviera Maya
          </p>
        </div>

        <div className="why-choose-grid">
          <div className="why-choose-item">
            <div className="why-choose-icon-container">
              <Shield className="why-choose-icon" />
            </div>
            <h3 className="why-choose-item-title">Sin Romper</h3>
            <p className="why-choose-item-description">Técnicas no invasivas que preservan sus instalaciones</p>
          </div>

          <div className="why-choose-item">
            <div className="why-choose-icon-container">
              <Wrench className="why-choose-icon" />
            </div>
            <h3 className="why-choose-item-title">Máquinas Especializadas</h3>
            <p className="why-choose-item-description">Equipos de alta presión y tecnología avanzada</p>
          </div>

          <div className="why-choose-item">
            <div className="why-choose-icon-container">
              <Clock className="why-choose-icon" />
            </div>
            <h3 className="why-choose-item-title">Servicio 24 Horas</h3>
            <p className="why-choose-item-description">Disponible todos los días del año para emergencias</p>
          </div>

          <div className="why-choose-item">
            <div className="why-choose-icon-container">
              <Award className="why-choose-icon" />
            </div>
            <h3 className="why-choose-item-title">Garantía Total</h3>
            <p className="why-choose-item-description">6 meses de garantía en todos nuestros trabajos</p>
          </div>
        </div>

        <div className="additional-features">
          <div className="additional-features-grid">
            <div>
              <h3 className="additional-features-title">
                Servicio Técnico Especializado
              </h3>
              <div className="additional-features-list">
                <div className="additional-feature">
                  <CheckCircle className="additional-feature-icon" />
                  <span className="additional-feature-text">Atención a domicilio en Cancún, Playa y Tulum</span>
                </div>
                <div className="additional-feature">
                  <CheckCircle className="additional-feature-icon" />
                  <span className="additional-feature-text">Diagnóstico gratuito y presupuesto sin compromiso</span>
                </div>
                <div className="additional-feature">
                  <CheckCircle className="additional-feature-icon" />
                  <span className="additional-feature-text">Técnicos certificados con años de experiencia</span>
                </div>
                <div className="additional-feature">
                  <CheckCircle className="additional-feature-icon" />
                  <span className="additional-feature-text">Máquinas especiales para destape sin romper</span>
                </div>
              </div>
            </div>
            <div className="additional-features-image-container">
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2F80626eae48e1459bbfb4601877a0c657%2F7444c1c715c94f07a24ab51c46627e3d?format=webp&width=800"
                alt="Drenajes del Caribe - Servicios en Cancún, Playa del Carmen y Tulum"
                className="additional-features-image"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
