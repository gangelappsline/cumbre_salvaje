import { useState } from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import { Router, Route } from 'react-router-dom';
import Orders from './pages/admin/orders/Orders';
import Home from './pages/Home';



function App() {

  return (
    <div style={{ display: 'flex', height: '100vh', fontFamily: 'Inter, sans-serif', background: '#f8fafc' }}>
      {/* Sidebar */}
      <Sidebar />
      <Route path="/" element={<Home />} />
      <Route path="/admin/orders" element={<Orders />} />
      

      {/* Carrito */}
      <aside style={{ width: 340, background: '#fff', borderLeft: '1px solid #eee', padding: 32, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', color: '#94a3b8' }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🛒</div>
          <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 8 }}>No hay cuenta seleccionada</div>
          <div style={{ fontSize: 15 }}>Selecciona o crea una cuenta para ver el carrito</div>
        </div>
      </aside>
    </div>
  );
}

export default App;