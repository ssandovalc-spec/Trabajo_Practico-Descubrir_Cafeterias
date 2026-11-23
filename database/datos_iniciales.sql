/* DATOS DE TABLA CAFETERIAS */

INSERT INTO cafeterias (
    nombre,
    descripcion,
    telefono,
    tipo,
    ubicacion,
    horario_apertura,
    horario_cierre
) VALUES
(
    'Cafe del Bosque',
    'Cafeteria rodeada de naturaleza y espacios verdes.',
    '1123456789',
    'pet_friendly',
    'Palermo, Buenos Aires',
    '08:00',
    '20:00'
),
(
    'Letras y Cafe',
    'Un espacio literario para disfrutar de un buen cafe y leer.',
    '1145678901',
    'literaria',
    'Caballito, Buenos Aires',
    '09:00',
    '21:00'
),
(
    'Origen Coffee',
    'Cafeteria especializada en cafe de origen y metodos de filtrado.',
    '1198765432',
    'especialidad',
    'Villa Crespo, Buenos Aires',
    '08:30',
    '19:30'
);


/* DATOS DE TABLA PRODUCTOS */

INSERT INTO productos (
    nombre,
    descripcion,
    precio,
    categoria,
    id_cafeteria,
    restricciones_alimentarias
) VALUES
(
    'Capuccino',
    'Cafe espresso con leche vaporizada.',
    3500.00,
    'bebida',
    1,
    'vegetariano'
),
(
    'Brownie',
    'Brownie de chocolate artesanal.',
    2800.00,
    'postre',
    1,
    'vegano'
),
(
    'Cheesecake',
    'Torta de queso con frutos rojos.',
    4200.00,
    'postre',
    2,
    'ninguna'
),
(
    'Latte',
    'Cafe espresso con leche.',
    3200.00,
    'bebida',
    3,
    'vegetariano'
);


/* DATOS DE TABLA RESENAS*/


INSERT INTO resenas (
    nombre_usuario,
    titulo,
    descripcion,
    id_cafeteria,
    valoracion,
    fecha
) VALUES
(
    'Sofia',
    'Excelente ambiente',
    'Un lugar muy tranquilo y acogedor.',
    1,
    5,
    '2026-11-15'
),
(
    'Martin',
    'Muy buena experiencia',
    'Me gusto mucho la variedad de libros y el cafe.',
    2,
    4,
    '2026-11-17'
),
(
    'Lucia',
    'Cafe de calidad',
    'Muy buenos metodos de preparacion y atencion.',
    3,
    5,
    '2026-11-19'
);
