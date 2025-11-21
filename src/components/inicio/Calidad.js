import React, { useState, useEffect } from 'react';
import './Calidad.css';

const Calidad = () => {
  const [imagenActiva, setImagenActiva] = useState(0);

  const carruselImagenes = [
    "/images/productos/fideos.jpg",
    "/images/productos/snacks.jpg",
    "/images/productos/salsas.jpg"
  ];

  useEffect(() => {
    const intervalo = setInterval(() => {
      setImagenActiva((prev) => (prev + 1) % carruselImagenes.length);
    }, 4000);
    
    return () => clearInterval(intervalo);
  }, [carruselImagenes.length]);

  return (
    <section className="calidad-section">
      <div className="calidad-container">
        {/* Lado izquierdo - Contenido */}
        <div className="calidad-content">
          <div className="calidad-imagen">
            <img src="/images/miski_2.png" alt="Calidad alimentaria" />
          </div>
          <div className="calidad-texto">
            <h2>
              <span className="linea-1">Calidad alimentaria</span>
              <span className="linea-2">de exportación</span>
            </h2>
            <button className="btn-nuestros-productos">
              Nuestros productos
            </button>
          </div>
        </div>

        {/* Lado derecho - Carrusel */}
        <div className="calidad-carrusel">
          <div className="carrusel-container">
            <img 
              src={carruselImagenes[imagenActiva]} 
              alt="Productos" 
              className="carrusel-imagen"
            />
            <div className="carrusel-indicadores">
              {carruselImagenes.map((_, index) => (
                <button
                  key={index}
                  className={`indicador ${index === imagenActiva ? 'activo' : ''}`}
                  onClick={() => setImagenActiva(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Calidad;