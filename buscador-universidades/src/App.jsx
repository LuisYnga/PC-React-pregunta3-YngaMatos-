import { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [universidades, setUniversidades] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  // Obtener datos al cargar el componente
  useEffect(() => {
    const obtenerUniversidades = async () => {
      try {
        setCargando(true);
        setError(null);
       const respuesta = await axios.get('/api/search?country=Peru');
        setUniversidades(respuesta.data);
      } catch (err) {
        setError('Hubo un error al conectar con la API de universidades. Intenta nuevamente.');
      } finally {
        setCargando(false);
      }
    };

    obtenerUniversidades();
  }, []);

  // Filtrado dinámico sin recargar la página
  const universidadesFiltradas = universidades.filter((uni) =>
    uni.name.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Buscador de Universidades del Perú</h1>

      {/* Input de búsqueda controlado */}
      <input
        type="text"
        placeholder="Escribe el nombre de la universidad..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        style={{ width: '100%', padding: '10px', marginBottom: '20px', fontSize: '16px' }}
      />

      {/* Renderizado condicional: Cargando, Error o Lista */}
      {cargando && <p>Cargando...</p>}
      
      {error && <p style={{ color: 'red', fontWeight: 'bold' }}>{error}</p>}

      {!cargando && !error && (
        <ul>
          {universidadesFiltradas.length > 0 ? (
            universidadesFiltradas.map((uni, index) => (
              <li key={`${uni.name}-${index}`} style={{ marginBottom: '12px' }}>
                <strong>{uni.name}</strong> <br />
                {uni.web_pages && uni.web_pages[0] && (
                  <a href={uni.web_pages[0]} target="_blank" rel="noreferrer">
                    {uni.web_pages[0]}
                  </a>
                )}
              </li>
            ))
          ) : (
            <p>No se encontraron universidades con ese nombre.</p>
          )}
        </ul>
      )}
    </div>
  );
}

export default App;