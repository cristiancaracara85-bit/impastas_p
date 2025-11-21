import React from 'react';
import Header from '../components/inicio/Header';
import Calidad from '../components/inicio/Calidad';
import Productos from '../components/inicio/Productos';
import Distribuidores from '../components/inicio/Distribuidores';
import './Inicio.css';

const Inicio = () => {
  return (
    <>
      <Header />
      <Calidad />
      <Productos />
      <Distribuidores />
    </>
  );
};

export default Inicio;