# Gestión de Proyectos - Docker

## Requisitos
- Docker Desktop instalado
- Puertos 3000, 5000 y 5432 disponibles

## Instalación
1. Extraer todos los archivos
2. Abrir terminal en la carpeta
3. Ejecutar: docker-compose up --build

## Uso
- Frontend: http://localhost:3000
- API: http://localhost:5000/api/proyectos

## Comandos útiles
- Detener: docker-compose down
- Ver logs: docker-compose logs
- Reiniciar: docker-compose up

## Estructura
- backend/: API Node.js
- frontend-correcto/: React App
- init-scripts/: Scripts de base de datos
