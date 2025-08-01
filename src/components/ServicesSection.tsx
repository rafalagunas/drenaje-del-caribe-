import { Wrench, Shield, Clock, CheckCircle, Droplets, Toilet, Filter, Archive } from "lucide-react";
import "./ServicesSection.css";

export default function ServicesSection() {
  return (
    <section id="servicios" className="services-section">
      <div className="services-container">
        <div className="services-header">
          <h2 className="services-title">
            Nuestros Servicios Especializados
          </h2>
          <p className="services-description">
            Contamos con la tecnología más avanzada para solucionar cualquier problema de drenaje sin dañar sus instalaciones
          </p>
        </div>

        <div className="services-grid">
          <div className="service-card service-card-emergency">
            <div className="service-card-header">
              <div className="service-icon-container service-icon-emergency">
                <Wrench className="service-icon service-icon-red" />
              </div>
              <h3 className="service-card-title service-card-title-emergency">Cañerías Tapadas</h3>
              <p className="service-card-description">
                ¿Cañería tapada? Contáctenos, le solucionamos rápidamente con máquinas especiales.
              </p>
            </div>
            <div className="service-card-content">
              <div className="service-features">
                <div className="service-feature">
                  <CheckCircle className="service-feature-icon" />
                  <span>Solución rápida</span>
                </div>
                <div className="service-feature">
                  <CheckCircle className="service-feature-icon" />
                  <span>Sin romper</span>
                </div>
              </div>
            </div>
          </div>

          <div className="service-card">
            <div className="service-card-header">
              <div className="service-icon-container service-icon-blue">
                <Droplets className="service-icon service-icon-primary" />
              </div>
              <h3 className="service-card-title">Limpieza de Drenajes</h3>
              <p className="service-card-description">
                Servicio completo de limpieza y mantenimiento de sistemas de drenaje.
              </p>
            </div>
            <div className="service-card-content">
              <div className="service-features">
                <div className="service-feature">
                  <CheckCircle className="service-feature-icon" />
                  <span>Limpieza profunda</span>
                </div>
                <div className="service-feature">
                  <CheckCircle className="service-feature-icon" />
                  <span>Mantenimiento preventivo</span>
                </div>
              </div>
            </div>
          </div>

          <div className="service-card">
            <div className="service-card-header">
              <div className="service-icon-container service-icon-purple">
                <Filter className="service-icon service-icon-purple-text" />
              </div>
              <h3 className="service-card-title">Destape de Coladeras</h3>
              <p className="service-card-description">
                Especialistas en destape de coladeras y sistemas de filtrado.
              </p>
            </div>
            <div className="service-card-content">
              <div className="service-features">
                <div className="service-feature">
                  <CheckCircle className="service-feature-icon" />
                  <span>Coladeras de piso</span>
                </div>
                <div className="service-feature">
                  <CheckCircle className="service-feature-icon" />
                  <span>Sistemas de filtrado</span>
                </div>
              </div>
            </div>
          </div>

          <div className="service-card">
            <div className="service-card-header">
              <div className="service-icon-container service-icon-orange">
                <Toilet className="service-icon service-icon-orange-text" />
              </div>
              <h3 className="service-card-title">Destape de Escusados</h3>
              <p className="service-card-description">
                Servicio especializado para WC y sanitarios tapados.
              </p>
            </div>
            <div className="service-card-content">
              <div className="service-features">
                <div className="service-feature">
                  <CheckCircle className="service-feature-icon" />
                  <span>WC residenciales</span>
                </div>
                <div className="service-feature">
                  <CheckCircle className="service-feature-icon" />
                  <span>Sanitarios comerciales</span>
                </div>
              </div>
            </div>
          </div>

          <div className="service-card">
            <div className="service-card-header">
              <div className="service-icon-container service-icon-green">
                <Archive className="service-icon service-icon-green-text" />
              </div>
              <h3 className="service-card-title">Destape de Registros</h3>
              <p className="service-card-description">
                Limpieza y destape de registros de drenaje sanitario.
              </p>
            </div>
            <div className="service-card-content">
              <div className="service-features">
                <div className="service-feature">
                  <CheckCircle className="service-feature-icon" />
                  <span>Registros principales</span>
                </div>
                <div className="service-feature">
                  <CheckCircle className="service-feature-icon" />
                  <span>Registros secundarios</span>
                </div>
              </div>
            </div>
          </div>

          <div className="service-card">
            <div className="service-card-header">
              <div className="service-icon-container service-icon-cyan">
                <Shield className="service-icon service-icon-cyan-text" />
              </div>
              <h3 className="service-card-title">Drenajes Pluviales</h3>
              <p className="service-card-description">
                Limpieza y mantenimiento de sistemas de agua de lluvia.
              </p>
            </div>
            <div className="service-card-content">
              <div className="service-features">
                <div className="service-feature">
                  <CheckCircle className="service-feature-icon" />
                  <span>Canaletas y bajadas</span>
                </div>
                <div className="service-feature">
                  <CheckCircle className="service-feature-icon" />
                  <span>Drenes de techo</span>
                </div>
              </div>
            </div>
          </div>

          <div className="service-card">
            <div className="service-card-header">
              <div className="service-icon-container service-icon-yellow">
                <Clock className="service-icon service-icon-yellow-text" />
              </div>
              <h3 className="service-card-title">Servicio de Emergencia</h3>
              <p className="service-card-description">
                Disponibles 24/7 para atender sus emergencias de drenaje.
              </p>
            </div>
            <div className="service-card-content">
              <div className="service-features">
                <div className="service-feature">
                  <CheckCircle className="service-feature-icon" />
                  <span>Respuesta en 30 min</span>
                </div>
                <div className="service-feature">
                  <CheckCircle className="service-feature-icon" />
                  <span>Servicio 24/7</span>
                </div>
              </div>
            </div>
          </div>

          <div className="service-card">
            <div className="service-card-header">
              <div className="service-icon-container service-icon-indigo">
                <Wrench className="service-icon service-icon-indigo-text" />
              </div>
              <h3 className="service-card-title">Drenajes Sanitarios</h3>
              <p className="service-card-description">
                Destapamos baños, cocinas y toda instalación sanitaria.
              </p>
            </div>
            <div className="service-card-content">
              <div className="service-features">
                <div className="service-feature">
                  <CheckCircle className="service-feature-icon" />
                  <span>Baños y cocinas</span>
                </div>
                <div className="service-feature">
                  <CheckCircle className="service-feature-icon" />
                  <span>Lavabos y fregaderos</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
