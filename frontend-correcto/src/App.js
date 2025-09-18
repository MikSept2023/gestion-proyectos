import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProjectForm from './components/ProjectForm';
import ProjectList from './components/ProjectList';
import './App.css';

function App() {
  const [proyectos, setProyectos] = useState([]);
  const [loading, setLoading] = useState(true);
  //const API_URL = '/api';

  const fetchProyectos = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/proyectos');
      //const response = await axios.get(`${API_URL}/proyectos`); 
      setProyectos(response.data);
    } catch (error) {
      console.error('Error cargando proyectos:', error);
      alert('Error al conectar con el servidor');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProyectos();
  }, []);

  const handleProjectCreated = (newProject) => {
    setProyectos([newProject, ...proyectos]);
  };

  return (
    <div className="App">
      <h1>Gestión de Proyectos</h1>
      <ProjectForm onProjectCreated={handleProjectCreated} />
      <ProjectList proyectos={proyectos} loading={loading} />
    </div>
  );
}

export default App;