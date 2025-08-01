import { Phone, Mail, MapPin } from "lucide-react";
import "./ContactSection.css";

export default function ContactSection() {
  return (
    <section id="contacto" className="contact-section">
      <div className="contact-container">
        <div className="contact-header">
          <h2 className="contact-title">
            ¿Necesitas Ayuda Urgente?
          </h2>
          <p className="contact-description">
            Contáctanos ahora y recibe atención inmediata
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-card">
            <div className="contact-card-header">
              <Phone className="contact-card-icon" />
              <h3 className="contact-card-title">Llamada de Emergencia</h3>
              <p className="contact-card-description">
                Disponible 24/7 para atender sus emergencias
              </p>
            </div>
            <div className="contact-card-content">
              <div className="contact-phone">
                +52 (998) 389-4562
              </div>
              <button className="contact-button">
                Llamar Ahora
              </button>
            </div>
          </div>

          <div className="contact-card">
            <div className="contact-card-header">
              <Mail className="contact-card-icon" />
              <h3 className="contact-card-title">Email</h3>
              <p className="contact-card-description">
                Envíanos tu consulta y te respondemos pronto
              </p>
            </div>
            <div className="contact-card-content">
              <div className="contact-email">
                info@drenajesdelcaribe.com
              </div>
              <button className="contact-button">
                Escribir Email
              </button>
            </div>
          </div>

          <div className="contact-card">
            <div className="contact-card-header">
              <MapPin className="contact-card-icon" />
              <h3 className="contact-card-title">Ubicación</h3>
              <p className="contact-card-description">
                Cobertura en toda la zona de Cancún, Playa y Tulum
              </p>
            </div>
            <div className="contact-card-content">
              <div className="contact-location">
                Cancún, Playa del Carmen y Tulum
              </div>
              <button className="contact-button">
                Ver Mapa
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
