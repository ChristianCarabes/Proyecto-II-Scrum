import React from 'react';
import './App.css';
import LoginForm from './components/LoginForm';

function App() {
  const handleLogin = (status) => {
    console.log("¿Sesión iniciada?", status);
  };

  return (
    <div className="App">
      
      <nav style={{ padding: '20px', backgroundColor: '#282c34', color: 'white' }}>
        <h1>Mi Proyecto Web - Sprint 1</h1>
      </nav>
      
      <main style={{ marginTop: '40px' }}>
        <LoginForm onLogin={handleLogin} />
      </main>
    </div>
  );
}

export default App;