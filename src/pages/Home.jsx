import { useState } from 'react';
import '../App.css';
const Home = () => {
    const categorias = [
  'Hamburguesas',
  'Bebidas',
  'Snacks',
  'Postres',
  'Hot Dogs',
  'Helados artesanales cumbre salvaje',
  'Pollos asados cumbre salvaje',
  'Elotes cumbre salvaje',
  'Jicamas con chile estilo cumbre salvaje'
];

const productos = [
  { nombre: 'Clásica', precio: 8.99, stock: 50 },
  { nombre: 'Doble Queso', precio: 10.99, stock: 40 },
  { nombre: 'Bacon Deluxe', precio: 12.99, stock: 25 },
  { nombre: 'Vegetariana', precio: 9.99, stock: 30 }
];


  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState(categorias[0]);
  return (
    <div>
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: 32 }}>
        <h1 className="text-3xl font-bold underline">
          Hello CS!
        </h1>
        {/* Categorías */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
          {categorias.map(cat => (
            <button
              key={cat}
              onClick={() => setCategoriaSeleccionada(cat)}
              style={{
                padding: '10px 18px',
                borderRadius: 12,
                border: categoriaSeleccionada === cat ? '2px solid #22c55e' : '1px solid #e5e7eb',
                background: categoriaSeleccionada === cat ? '#f0fdf4' : '#fff',
                color: '#334155',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              <span role="img" aria-label="icon" style={{ marginRight: 6 }}>🍔</span>
              {cat}
            </button>
          ))}
        </div>

        {/* Productos */}
        <div>
          <h2 style={{ fontWeight: 700, fontSize: 24, marginBottom: 16 }}>Productos</h2>
          <div style={{ display: 'flex', gap: 18 }}>
            {productos.map(p => (
              <div key={p.nombre} style={{ background: '#fff', borderRadius: 16, padding: 18, boxShadow: '0 1px 4px #0001', minWidth: 160 }}>
                <div style={{ fontSize: 40, textAlign: 'center', marginBottom: 8 }}>🍔</div>
                <div style={{ fontWeight: 700, fontSize: 18 }}>{p.nombre}</div>
                <div style={{ color: '#64748b', fontSize: 14, marginBottom: 8 }}>Hamburguesa de...</div>
                <div style={{ color: '#22c55e', fontWeight: 700, fontSize: 18 }}>${p.precio.toFixed(2)}</div>
                <div style={{ color: '#64748b', fontSize: 13 }}>Stock: {p.stock}</div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;