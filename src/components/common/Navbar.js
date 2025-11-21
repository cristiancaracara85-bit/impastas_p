import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/">
          <img src="/images/speedy_1.png" alt="Logo Speedy" className="nav-logo" />
        </Link>
        
        <div className="nav-menu">
          <Link to="/" className="nav-link">Inicio</Link>
          <Link to="/nosotros" className="nav-link">Nosotros</Link>
          <a href="#productos" className="nav-link">Fideos</a>
          <a href="#recetas" className="nav-link">Recetas</a>
          <a href="#contacto" className="nav-link">Contactos</a>
        </div>
        
        <button className="btn-registrarse">Registrarse</button>
      </div>
    </nav>
  );
};

export default Navbar;