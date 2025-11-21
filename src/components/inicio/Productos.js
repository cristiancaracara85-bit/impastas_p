import React from 'react';
import './Productos.css';

const Productos = () => {
  const recetas = [
    {
      nombre: "Sopa de Maní con Pollo",
      imagen: "/images/recetas/sopaMani.jpg",
      descripcion: "Deliciosa sopa cremosa de maní con pollo"
    },
    {
      nombre: "Sopa de Pollo", 
      imagen: "/images/recetas/sopaPollo.jpg",
      descripcion: "Sopa tradicional de pollo con verduras"
    },
    {
      nombre: "Spaghetto con Salsa Huacataya",
      imagen: "/images/recetas/Spaghetto.jpg", 
      descripcion: "Pasta con salsa de huacataya"
    }
  ];

  return (
    <section className="productos" id="recetas">
      <div className="recetas-container">
        {/* Encabezado con título y botón */}
        <div className="recetas-header">
          <div className="recetas-titulo">
            <h3>Recetas</h3>
          </div>
          <button className="btn-ver-todas">
            Ver todas
          </button>
        </div>

        {/* Imágenes debajo del encabezado */}
        <div className="recetas-imagenes">
          <div className="recetas-grid">
            {recetas.map((receta, index) => (
              <div key={index} className="receta-card">
                <img 
                  src={receta.imagen} 
                  alt={receta.nombre}
                  className="receta-imagen"
                />
                <div className="receta-info">
                  <h4>{receta.nombre}</h4>
                  <p>{receta.descripcion}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Productos;