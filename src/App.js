import React, { useState } from 'react';
import './App.css';
import LoginForm from './components/LoginForm';


const Dashboard = () => {
  const [cartCount, setCartCount] = useState(0);

  
  const addToCart = () => setCartCount(prev => prev + 1);

  return (
    <div style={{ padding: '20px', textAlign: 'left', maxWidth: '800px', margin: '0 auto' }}>
      <h2>Panel de Control - Seguimiento de Sprints</h2>
      
      <section style={{ marginBottom: '30px', border: '1px solid #ddd', padding: '15px', borderRadius: '8px' }}>
        <h3>🚀 Sprint 1: Core de Ventas</h3>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          {/* SI-2: Carrito */}
          <div style={{ background: '#f4f4f4', padding: '15px', borderRadius: '5px', flex: 1 }}>
            <h4>SI-2: Carrito</h4>
            <p>Productos: <strong>{cartCount}</strong></p>
            <button onClick={addToCart}>Añadir Producto</button>
          </div>

          
          <div style={{ background: '#e1f5fe', padding: '15px', borderRadius: '5px', flex: 1 }}>
            <h4>SI-1: Checkout</h4>
            <button 
              disabled={cartCount === 0} 
              onClick={() => alert('Procesando pago seguro... (Simulación SI-1)')}
            >
              Proceder al Pago
            </button>
            {cartCount === 0 && <p style={{fontSize: '12px', color: 'gray'}}>Añade algo al carrito para pagar</p>}
          </div>
        </div>
      </section>

      <section style={{ opacity: 0.6 }}>
        <h3>📅 Sprint 2: Catálogo y Avisos (Pendiente)</h3>
        <p>• SI-3 Navegación | • SI-4 Buscador | • SI-5 Avisos</p>
      </section>
    </div>
  );
};

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = (status) => {
    setIsLoggedIn(status);
    console.log("Sesión iniciada correctamente.");
  };

  return (
    <div className="App">
      <nav style={{ 
        padding: '10px 20px', 
        backgroundColor: '#1d3557', 
        color: 'white', 
        display: 'flex', 
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <h1 style={{ fontSize: '1.2rem' }}>E-Commerce Unidad II</h1>
        {isLoggedIn && (
          <button 
            onClick={() => setIsLoggedIn(false)}
            style={{ backgroundColor: '#e63946', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}
          >
            Cerrar Sesión
          </button>
        )}
      </nav>
      
      <main style={{ marginTop: '20px' }}>
        {!isLoggedIn ? (
          <div style={{ marginTop: '50px' }}>
            <LoginForm onLogin={handleLogin} />
          </div>
        ) : (
          <Dashboard />
        )}
      </main>
    </div>
  );
}

export default App;