"use client"

import { Star, Phone } from "lucide-react";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import "./TestimonialsSection.css";

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "María González",
      location: "Cancún Centro",
      service: "Destape de Cañería",
      text: "Excelente servicio! Se tapó la cañería de mi casa y llegaron en menos de 30 minutos. Lo solucionaron sin romper nada y el precio fue muy justo. Totalmente recomendados.",
      avatar: "MG"
    },
    {
      name: "Carlos Hernández",
      location: "Playa del Carmen",
      service: "Drenaje Pluvial",
      text: "Muy profesionales. Limpiaron todo el drenaje pluvial de mi negocio antes de la temporada de lluvias. El trabajo quedó perfecto y me dieron garantía de 6 meses.",
      avatar: "CH"
    },
    {
      name: "Ana Rodríguez",
      location: "Tulum",
      service: "Emergencia 24/7",
      text: "Los llamé un domingo en la noche por una emergencia y vinieron inmediatamente. Solucionaron el problema del baño en 1 hora. Muy agradecida por su rapidez.",
      avatar: "AR"
    },
    {
      name: "Roberto Jiménez",
      location: "Cancún Hotel Zone",
      service: "Limpieza de Drenajes",
      text: "Contrato sus servicios para mi hotel cada 6 meses. Siempre llegan puntuales, trabajan limpio y son muy confiables. Los recomiendo ampliamente.",
      avatar: "RJ"
    },
    {
      name: "Patricia Morales",
      location: "Puerto Morelos",
      service: "Destape de Coladeras",
      text: "Las coladeras de mi casa se taparon después de una tormenta. Vinieron con sus máquinas especiales y en 2 horas todo estaba funcionando perfecto.",
      avatar: "PM"
    },
    {
      name: "Fernando López",
      location: "Playa del Carmen",
      service: "Destape de Registros",
      text: "Servicio excelente y precio justo. Destaparon el registro principal de mi casa sin causar ningún daño. Son los mejores en la Riviera Maya.",
      avatar: "FL"
    }
  ];

  return (
    <section className="testimonials-section">
      <div className="testimonials-container">
        <div className="testimonials-header">
          <h2 className="testimonials-title">
            Lo Que Dicen Nuestros Clientes
          </h2>
          <p className="testimonials-description">
            Miles de clientes satisfechos en Cancún, Playa del Carmen y Tulum confían en nuestros servicios
          </p>
        </div>

        <div className="testimonials-swiper-container">
          <Swiper
            modules={[Pagination, Autoplay, Navigation]}
            spaceBetween={30}
            slidesPerView={1}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            navigation={{
              nextEl: '.swiper-button-next',
              prevEl: '.swiper-button-prev',
            }}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            loop={true}
            className="testimonials-swiper"
          >
            {testimonials.map((testimonial, index) => (
              <SwiperSlide key={index} className="testimonial-slide">
                <div className="testimonial-card">
                  <div className="testimonial-content">
                    <div className="testimonial-rating">
                      <Star className="testimonial-star" />
                      <Star className="testimonial-star" />
                      <Star className="testimonial-star" />
                      <Star className="testimonial-star" />
                      <Star className="testimonial-star" />
                    </div>
                    <p className="testimonial-text">
                      {testimonial.text}
                    </p>
                  </div>
                  <div className="testimonial-footer">
                    <div className="testimonial-avatar">
                      {testimonial.avatar}
                    </div>
                    <div className="testimonial-info">
                      <div className="testimonial-name">{testimonial.name}</div>
                      <div className="testimonial-location">{testimonial.location}</div>
                      <div className="testimonial-service">{testimonial.service}</div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          
          {/* Navigation buttons */}
          <div className="swiper-button-prev testimonials-nav-btn"></div>
          <div className="swiper-button-next testimonials-nav-btn"></div>
        </div>

        <div className="testimonials-stats">
          <div className="testimonials-stats-grid">
            <div className="testimonials-stat">
              <div className="testimonials-stat-number">5,000+</div>
              <div className="testimonials-stat-label">Servicios Realizados</div>
            </div>
            <div className="testimonials-stat">
              <div className="testimonials-stat-number">4.9/5</div>
              <div className="testimonials-stat-label">Calificación Promedio</div>
            </div>
            <div className="testimonials-stat">
              <div className="testimonials-stat-number">10+</div>
              <div className="testimonials-stat-label">Años de Experiencia</div>
            </div>
            <div className="testimonials-stat">
              <div className="testimonials-stat-number">24/7</div>
              <div className="testimonials-stat-label">Servicio Disponible</div>
            </div>
          </div>
        </div>

        <div className="testimonials-cta">
          <h3 className="testimonials-cta-title">
            ¿Necesitas Nuestros Servicios?
          </h3>
          <button className="testimonials-cta-button">
            <Phone />
            Contactar Ahora
          </button>
        </div>
      </div>
    </section>
  );
}
