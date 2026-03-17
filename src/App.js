import React, { useState } from 'react';
import './App.css';
import LoginForm from './components/LoginForm';

const Dashboard = () => (
  <div style={{ padding: '20px' }}>
    <h2>Panel de Control (Sprint 1 & 2)</h2>
    <p>Tarea SI-1: Checkout [En Desarrollo]</p>
    <p>Tarea SI-2: Carrito [Pendiente]</p>
  </div>
);

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = (status) => {
    setIsLoggedIn(status);
    console.log("Estado de la sesión:", status);
  };

  return (
    <div className="App">
      <nav style={{ padding: '20px', backgroundColor: '#282c34', color: 'white', display: 'flex', justifyContent: 'space-between' }}>
        <h1>Proyecto Web - Sprint 1</h1>
        {isLoggedIn && <button onClick={() => setIsLoggedIn(false)}>Salir</button>}
      </nav>
      
      <main style={{ marginTop: '40px' }}>
        {!isLoggedIn ? (
          <LoginForm onLogin={handleLogin} />
        ) : (
          <Dashboard />
        )}
      </main>
    </div>
  );
}

export default App;