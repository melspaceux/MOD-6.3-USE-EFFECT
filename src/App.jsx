import React, { useState, useEffect, useMemo } from 'react';

function App() {
  const [tareas, setTareas] = useState([]);
  const [nuevaTarea, setNuevaTarea] = useState('');
  const [duracion, setDuracion] = useState('');

  const calcularTiempoTotal = useMemo(() => {
    return tareas.reduce((total, tarea) => total + tarea.duracion, 0);
  }, [tareas]);

  useEffect(() => {
    document.title = `Total: ${calcularTiempoTotal} min`;
  }, [calcularTiempoTotal]);

  const agregarTarea = () => {
    if (nuevaTarea && duracion) {
      setTareas([...tareas, {
        nombre: nuevaTarea,
        duracion: parseInt(duracion)
      }]);
      setNuevaTarea('');
      setDuracion('');
    }
  };

  return (
    <div style={{ 
      padding: '40px', 
      fontFamily: 'system-ui, sans-serif', 
      maxWidth: '500px', 
      margin: '0 auto',
      color: '#333'
    }}>
      <h1 style={{ borderBottom: '2px solid #eee', paddingBottom: '10px' }}>Contador de Tareas</h1>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', margin: '20px 0', padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
        <input 
          type="text" 
          value={nuevaTarea} 
          onChange={(e) => setNuevaTarea(e.target.value)} 
          placeholder="Nombre de la tarea"
          style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
        />
        <input 
          type="number" 
          value={duracion} 
          onChange={(e) => setDuracion(e.target.value)} 
          placeholder="Duración (minutos)"
          style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
        />
        <button 
          onClick={agregarTarea}
          style={{ padding: '10px', background: '#007bff', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Agregar tarea
        </button>
      </div>

      <h2 style={{ fontSize: '1.2rem', marginTop: '30px' }}>Listado de Tareas</h2>
      <ul style={{ padding: '0', listStyle: 'none' }}>
        {tareas.length === 0 && <p style={{ color: '#888' }}>No hay tareas registradas</p>}
        {tareas.map((tarea, index) => (
          <li key={index} style={{ padding: '10px', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between' }}>
            <span>{tarea.nombre}</span>
            <span style={{ fontWeight: 'bold' }}>{tarea.duracion} min</span>
          </li>
        ))}
      </ul>

      <div style={{ marginTop: '30px', padding: '15px', background: '#e9ecef', borderRadius: '8px', textAlign: 'right' }}>
        <h3 style={{ margin: '0' }}>Tiempo Total: {calcularTiempoTotal} minutos</h3>
      </div>
    </div>
  );
}

export default App;
