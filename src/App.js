import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './styles/globals.css';
import './styles/variables.css';
// Quitar importación de App.css si está vacío
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import Inicio from './pages/Inicio';
import Nosotros from './pages/Nosotros';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/nosotros" element={<Nosotros />} />
            <Route path="*" element={<Inicio />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;