import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      {/* Video de fondo que ocupa todo el ancho */}
      <div className="video-background">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          className="background-video"
        >
          <source src="/videos/inpastas.mp4" type="video/mp4" />
          {/* Fallback en caso de que el video no cargue */}
          <img src="/images/miski_1.png" alt="Background fallback" />
        </video>
        <div className="video-overlay"></div>
      </div>

      {/* Contenido centrado sobre el video */}
      <div className="header-content">
        <div className="header-text">
          <h1>Más de 30 años ofreciendo productos de máxima calidad</h1>
          <div className="header-buttons">
            <button className="btn-ver-mas">Ver más</button>
            <button className="btn-ver-video">Ver video</button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;