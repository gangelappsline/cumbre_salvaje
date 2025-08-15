import { NavLink } from "react-router-dom";

const Sidebar = () => {
    return (
    <div>
      <aside style={{ width: 250, background: '#fff', borderRight: '1px solid #eee', padding: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 32 }}>
          <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Logo" style={{ width: 40, borderRadius: 20, marginRight: 12 }} />
          <span style={{ fontWeight: 700, fontSize: 20 }}>Cumbre Salvaje</span>
        </div>
        <button style={{ width: '100%', background: '#22c55e', color: '#fff', border: 'none', borderRadius: 8, padding: 12, fontWeight: 600, marginBottom: 16 }}>
          Punto de Venta
        </button>
        <div style={{ marginBottom: 32 }}>
          <div style={{ color: '#64748b', fontWeight: 600, marginBottom: 8 }}>ANÁLISIS</div>
          <ul style={{ listStyle: 'none', padding: 0, color: '#334155', fontWeight: 500 }}>
            <li style={{ marginBottom: 8 }}>Dashboard</li>
            <li style={{ marginBottom: 8 }}>Ventas</li>
            <NavLink to="/admin/orders" style={{ textDecoration: 'none', color: '#334155' }}>Orders</NavLink>
            <li style={{ marginBottom: 8 }}>Inventario</li>
            <li style={{ marginBottom: 8 }}>Productos</li>
            <li style={{ marginBottom: 8 }}>Clientes</li>
            <li style={{ marginBottom: 8 }}>Finanzas</li>
            <li>Forecast</li>
          </ul>
        </div>
      </aside>
    </div>
  );
};

export default Sidebar;