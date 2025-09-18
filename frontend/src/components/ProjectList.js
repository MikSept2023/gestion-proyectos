import React from 'react';

const ProjectList = ({ proyectos, loading }) => {
  if (loading) {
    return <div style={{ padding: '20px' }}>Cargando proyectos...</div>;
  }

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h2>Lista de Proyectos</h2>
      {proyectos.length === 0 ? (
        <p>No hay proyectos creados</p>
      ) : (
        <div style={{ display: 'grid', gap: '15px' }}>
          {proyectos.map(proyecto => (
            <div key={proyecto.id} style={{ 
              border: '1px solid #ddd', 
              padding: '15px', 
              borderRadius: '5px' 
            }}>
              <h3>{proyecto.nombre}</h3>
              <p>{proyecto.descripcion || 'Sin descripción'}</p>
              <p><strong>Estado:</strong> {proyecto.estado}</p>
              <p><strong>Creado:</strong> {new Date(proyecto.creado_en).toLocaleDateString()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectList;