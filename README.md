# Descubrir Cafeterías

Aplicación web para descubrir cafeterías de especialidad. Permite
consultar cafeterías, conocer sus productos y leer reseñas de otros
visitantes.

## Tecnologías

- Frontend: HTML, CSS y JavaScript.
- Backend: Node.js y Express.
- Base de datos: PostgreSQL.
- Control de versiones: Git y GitHub.
- Contenedores: Docker y Docker Compose.

## Estructura del proyecto

```text
descubrir_cafeterias/
├── frontend/
│   ├── index.html
│   ├── cafeterias.html
│   ├── detalle_cafeteria.html
│   └── administracion.html
├── database/
│   ├── schema.sql
│   └── datos_iniciales.sql
└── README.md
```

## Modelo de datos

La base de datos cuenta con tres entidades principales:

- Cafeterías: información general y ubicación de cada establecimiento.
- Productos: productos ofrecidos por cada cafetería.
- Reseñas: opiniones y valoraciones de los visitantes.

Las cafeterías se relacionan con productos y reseñas.

## Como levantar

### Backend completo:
```sh
make run-backend
```
### Base de datos:
```sh
make start-db
o
cd ./backend && docker-compose up -d
o
cd backend && docker compose up -d
```
### Servidor:
```sh
make start-backend
o
cd ./backend && npm run start
```
### Detener base de datos:
```sh
make stop-db
o
docker compose down
```

## Conectar a base de datos via terminal y consultar tablas
```sh
docker exec -it ID psql -U postgres -d DescubrirCafeterias
docker \dt
docker \d cafeterias
```

## Estado del proyecto

Actualmente se encuentra en desarrollo.

Ya se incorporaron la estructura inicial del frontend y los archivos
SQL para crear y cargar la base de datos. El backend y la integración
entre los componentes se desarrollarán en las siguientes etapas.
