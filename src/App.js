import React, { useState, useMemo } from 'react';
import './App.css';

const Dashboard = () => {
  const [cartCount, setCartCount] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("Todos");
  const [showAviso, setShowAviso] = useState(false); // SI-5

  
  const products = [
    { id: 1, name: "Licencia Windows 11", cat: "Software", price: 450 },
    { id: 2, name: "Router Cisco ISR", cat: "Hardware", price: 8500 },
    { id: 3, name: "Cable Consola USB", cat: "Hardware", price: 250 },
    { id: 4, name: "Antivirus Pro", cat: "Software", price: 600 },
  ];

  
  const filteredProducts = useMemo(() => {
    return products.filter(p => 
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (category === "Todos" || p.cat === category)
    );
  }, [searchTerm, category]);

  const handleAddToCart = () => {
    setCartCount(prev => prev + 1);
    
    setShowAviso(true);
    setTimeout(() => setShowAviso(false), 3000);
  };

  return (
    <div style={{ padding: '20px', textAlign: 'left', maxWidth: '900px', margin: '0 auto' }}>
      
      
      {showAviso && (
        <div style={{ 
          backgroundColor: '#4caf50', color: 'white', padding: '10px', 
          borderRadius: '5px', marginBottom: '15px', textAlign: 'center',
          animation: 'fadeIn 0.5s'
        }}>
          ¡Producto añadido con éxito al carrito!
        </div>
      )}

      <h2>Panel de Control - Gestión de E-Commerce</h2>
      
      
      <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '20px' }}>
        
        
        <aside>
          <div style={{ background: '#f4f4f4', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
            <h4>🛒 Mi Carrito (SI-2)</h4>
            <p>Items: <strong>{cartCount}</strong></p>
            <button 
              disabled={cartCount === 0}
              onClick={() => alert('SI-1: Redirigiendo a pasarela de pago segura...')}
              style={{ width: '100%', padding: '10px', cursor: cartCount > 0 ? 'pointer' : 'not-allowed' }}
            >
              Finalizar Compra (SI-1)
            </button>
          </div>
        </aside>

        
        <section>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
            
            <nav style={{ display: 'flex', gap: '5px' }}>
              {["Todos", "Software", "Hardware"].map(cat => (
                <button 
                  key={cat}
                  onClick={() => setCategory(cat)}
                  style={{ 
                    backgroundColor: category === cat ? '#1d3557' : '#ddd',
                    color: category === cat ? 'white' : 'black',
                    border: 'none', padding: '5px 12px', borderRadius: '15px', cursor: 'pointer'
                  }}
                >
                  {cat}
                </button>
              ))}
            </nav>

            
            <input 
              type="text" 
              placeholder="Buscar producto... (SI-4)" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ padding: '8px', borderRadius: '5px', border: '1px solid #ccc' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            {filteredProducts.map(p => (
              <div key={p.id} style={{ border: '1px solid #eee', padding: '10px', borderRadius: '5px' }}>
                <h5>{p.name}</h5>
                <p style={{ fontSize: '14px' }}>${p.price} MXN</p>
                <button onClick={handleAddToCart} style={{ fontSize: '12px' }}>Añadir</button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};