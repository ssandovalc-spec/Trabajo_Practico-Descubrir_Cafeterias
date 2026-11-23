CREATE TABLE cafeterias (
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    telefono VARCHAR(30),
    tipo VARCHAR(30) CHECK (
        tipo IN ('pet_friendly', 'tematica', 'literaria', 'especialidad')
        ),
    ubicacion VARCHAR(150),
    horario_apertura TIME,
    horario_cierre TIME
);

CREATE TABLE productos (
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    precio NUMERIC(6, 2) NOT NULL CHECK (precio >= 0),
    categoria VARCHAR(30) CHECK (
        categoria IN ('bebida', 'postre', 'acompanamiento')
    ),
    id_cafeteria INT NOT NULL,
    restricciones_alimentarias VARCHAR(30) CHECK (
        restricciones_alimentarias IN ( 'vegetariano', 'vegano', 'apto_celiacos', 'ninguna')
    ),
    FOREIGN KEY (id_cafeteria) REFERENCES cafeterias(id) ON DELETE CASCADE
);

CREATE TABLE resenas (
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nombre_usuario VARCHAR(50) NOT NULL,
    titulo VARCHAR(100) NOT NULL,
    descripcion TEXT NOT NULL,
    id_cafeteria INT NOT NULL,
    valoracion INT NOT NULL CHECK (
        valoracion BETWEEN 1 AND 5
    ),
    fecha DATE DEFAULT CURRENT_DATE,
    FOREIGN KEY (id_cafeteria) REFERENCES cafeterias(id) ON DELETE CASCADE
);