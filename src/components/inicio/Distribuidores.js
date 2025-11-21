import React from 'react';
import './Distribuidores.css';

const Distribuidores = () => {
  const distribuidores = [
    // Primera fila - 4 distribuidoras
    [
      {
        ciudad: "El Alto",
        telefonos: ["Telf: 2-830303", "Cel: +591 76204627"]
      },
      {
        ciudad: "La Paz", 
        telefonos: ["Telf: +591 77544293"]
      },
      {
        ciudad: "Cochabamba",
        telefonos: ["Telf: 4-430730", "Cel: +591 76971771", "+591 78500584"]
      },
      {
        ciudad: "Oruro",
        telefonos: ["Telf: +591 76149700"]
      }
    ],
    // Segunda fila - 3 distribuidoras
    [
      {
        ciudad: "Sucre",
        telefonos: ["Telf: +591 72427928"]
      },
      {
        ciudad: "Tarija",
        telefonos: ["Telf: +591 72978946"]
      },
      {
        ciudad: "Trinidad",
        telefonos: ["Telf: +591 71687334"]
      }
    ]
  ];

  return (
    <section className="distribuidores" id="distribuidores">
      <div className="distribuidores-container">
        {/* Título a la izquierda */}
        <div className="distribuidores-titulo">
          <h3>Distribuidoras</h3>
        </div>

        {/* Contenido de distribuidores en 2 filas */}
        <div className="distribuidores-content">
          {distribuidores.map((fila, indexFila) => (
            <div key={indexFila} className="distribuidores-fila">
              {fila.map((dist, indexDist) => (
                <div key={indexDist} className="distribuidor-card">
                  <div className="distribuidor-ciudad">{dist.ciudad}</div>
                  <div className="distribuidor-telefonos">
                    {dist.telefonos.map((telefono, indexTel) => (
                      <div key={indexTel} className="telefono">{telefono}</div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Distribuidores;