import React from 'react';
import './Nosotros.css';

const Nosotros = () => {
  return (
    <section className="nosotros" id="nosotros">
      <div className="nosotros-header">
        <div className="video-background">
          <video 
            autoPlay 
            muted 
            loop 
            playsInline
            className="background-video"
          >
            <source src="/videos/inpastas.mp4" type="video/mp4" />
            <img src="/images/miski_1.png" alt="Background fallback" />
          </video>
          <div className="video-overlay"></div>
        </div>

        <div className="nosotros-header-content">
          <div className="nosotros-header-text">
            <h1>Descubre nuestra historia de calidad en alimentos</h1>
            <div className="nosotros-description">
              <p>
                En INPASTAS S.A. nos comprometemos con la calidad en cada detalle, 
                avalados por certificaciones nacionales e internacionales y cumpliendo 
                normativas para exportar a varios países.
              </p>
            </div>
            <button className="btn-ver-video-nosotros">
              Ver video
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Nosotros;