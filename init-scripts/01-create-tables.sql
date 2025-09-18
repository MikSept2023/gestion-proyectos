CREATE TABLE IF NOT EXISTS proyectos (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    fecha_inicio DATE DEFAULT CURRENT_DATE,
    fecha_fin DATE,
    estado VARCHAR(20) DEFAULT 'activo',
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insertar datos de ejemplo opcionales
INSERT INTO proyectos (nombre, descripcion, estado) VALUES
('Proyecto Ejemplo 1', 'Este es un proyecto de ejemplo', 'activo'),
('Proyecto Ejemplo 2', 'Otro proyecto de demostración', 'pendiente')
ON CONFLICT DO NOTHING;