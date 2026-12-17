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
├── backend/
│   ├── controladores/
│   │   ├── cafeterias.js
│   │   ├── productos.js
│   │   └── resenas.js
│   ├── db.js
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
├── database/
│   ├── cafeterias.js
│   ├── datos_iniciales.sql
│   ├── productos.js
│   ├── resenas.js
│   └── schema.sql
├── frontend/
│   ├── assets/
│   ├── css/
│   │   ├── estilos.css
│   │   └── inicio.css
│   ├── js/
│   │   ├── admi_productos.js
│   │   ├── administracion.js
│   │   ├── cafeterias.js
│   │   ├── det_caf_productos.js
│   │   ├── det_caf_resenas.js
│   │   ├── inicio.js
│   │   └── resenas.js
│   ├── administracion.html
│   ├── cafeterias.html
│   ├── detalle_cafeteria.html
│   └── index.html
├── .env.example
├── .gitignore
├── Makefile
├── docker-compose.yaml
├── package.json
├── package-lock.json
└── README.md
```

## Modelo de datos

La base de datos cuenta con tres entidades principales:

- Cafeterías: información general y ubicación de cada establecimiento.
- Productos: productos ofrecidos por cada cafetería.
- Reseñas: opiniones y valoraciones de los visitantes.

Las cafeterías se relacionan con productos y reseñas.


## Configuracion del proyecto
1. Clonar el repositorio.
2. Crear el archivo .env a partir del archivo de ejemplo:
```sh
cp .env.example .env
```
3. Descargar las dependencias ejecutando:
```sh
npm --prefix backend install
```

## Cómo ejecutar el proyecto
Desde la carpeta principal:

### Iniciar la base de datos
Con Make:
```sh
make start-db
```
Con Docker Compose:
```sh
docker compose up -d postgres
```
### Iniciar el backend (servidor)
Con Make:
```sh
make start-backend
```
Alternativa:
```sh
npm run start
```
### Iniciar ambos
Con Make:
```sh
make run-backend
```

El servidor estará disponible en:
http://localhost:3000

### Detener la base de datos
Con Make:
```sh
make stop-db
```
Con Docker Compose:
```sh
docker compose down
```

## Conectar a base de datos desde la terminal
Para conectarse a PostgreSQL:
```sh
docker exec -it NOMBRE_CONTENEDOR psql -U postgres -d DescubrirCafeterias
```
Dentro de PostgreSQL:
```sh
\dt
\d cafeterias
```
