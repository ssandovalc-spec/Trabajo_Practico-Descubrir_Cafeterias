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
),
(
    'Rincon Verde',
    'Un espacio relajado con plantas, opciones saludables y un ambiente amigable con las mascotas.',
    '1143215678',
    'pet_friendly',
    'Belgrano, Buenos Aires',
    '08:00',
    '20:00'
),
(
    'Tinta y Aroma',
    'Una cafeteria literaria con libros, rincones de lectura y cafe artesanal.',
    '1156781234',
    'literaria',
    'Almagro, Buenos Aires',
    '09:00',
    '21:00'
),
(
    'Bruma Cafe',
    'Cafeteria de especialidad con granos seleccionados y pasteleria artesanal.',
    '1145673210',
    'especialidad',
    'Recoleta, Buenos Aires',
    '08:00',
    '19:00'
),
(
    'La Esquina Dulce',
    'Un lugar tematico inspirado en la pasteleria tradicional y los sabores caseros.',
    '1167892345',
    'tematica',
    'Flores, Buenos Aires',
    '09:00',
    '20:00'
),
(
    'Cafe Central',
    'Un espacio moderno para disfrutar de cafe de especialidad y propuestas dulces.',
    '1134567890',
    'especialidad',
    'San Telmo, Buenos Aires',
    '08:30',
    '20:00'
),
(
    'Patio de Cafe',
    'Cafeteria con patio al aire libre, plantas y espacio para compartir con mascotas.',
    '1176543210',
    'pet_friendly',
    'Colegiales, Buenos Aires',
    '08:00',
    '20:00'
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
),

-- Rincon Verde
(
    'Limonada natural',
    'Limonada fresca preparada con limones naturales.',
    2500.00,
    'bebida',
    4,
    'vegano'
),
(
    'Tostadas integrales',
    'Tostadas de pan integral con mermelada casera.',
    3000.00,
    'acompanamiento',
    4,
    'vegetariano'
),
(
    'Budin de banana',
    'Budin casero de banana y avena.',
    2800.00,
    'postre',
    4,
    'vegano'
),

-- Tinta y Aroma
(
    'Chocolate caliente',
    'Chocolate caliente preparado con leche.',
    3300.00,
    'bebida',
    5,
    'vegetariano'
),
(
    'Medialunas',
    'Dos medialunas de manteca recien horneadas.',
    2200.00,
    'acompanamiento',
    5,
    'ninguna'
),
(
    'Torta de manzana',
    'Porcion de torta casera de manzana y canela.',
    3500.00,
    'postre',
    5,
    'vegetariano'
),

-- Bruma Cafe
(
    'Flat White',
    'Cafe espresso doble con leche texturizada.',
    3800.00,
    'bebida',
    6,
    'vegetariano'
),
(
    'Cookie de chocolate',
    'Galleta artesanal con chips de chocolate.',
    2500.00,
    'postre',
    6,
    'vegetariano'
),
(
    'Tostado de campo',
    'Sandwich tostado de jamon y queso en pan artesanal.',
    4800.00,
    'acompanamiento',
    6,
    'ninguna'
),

-- La Esquina Dulce
(
    'Submarino',
    'Leche caliente acompañada de una barra de chocolate.',
    3000.00,
    'bebida',
    7,
    'vegetariano'
),
(
    'Alfajor de maicena',
    'Alfajor artesanal relleno de dulce de leche.',
    2200.00,
    'postre',
    7,
    'vegetariano'
),
(
    'Pastafrola',
    'Porcion de pastafrola casera de membrillo.',
    3200.00,
    'postre',
    7,
    'vegetariano'
),

-- Cafe Central
(
    'Americano',
    'Cafe espresso diluido con agua caliente.',
    2800.00,
    'bebida',
    8,
    'vegano'
),
(
    'Cheesecake de frutos rojos',
    'Porcion de cheesecake con cobertura de frutos rojos.',
    4500.00,
    'postre',
    8,
    'ninguna'
),
(
    'Croissant',
    'Croissant de manteca horneado diariamente.',
    2700.00,
    'acompanamiento',
    8,
    'vegetariano'
),

-- Patio de Cafe
(
    'Iced Latte',
    'Cafe espresso con leche fria y hielo.',
    3600.00,
    'bebida',
    9,
    'vegetariano'
),
(
    'Muffin de arandanos',
    'Muffin casero con arandanos frescos.',
    2900.00,
    'postre',
    9,
    'vegetariano'
),
(
    'Sandwich vegetariano',
    'Sandwich de vegetales frescos y queso.',
    4200.00,
    'acompanamiento',
    9,
    'vegetariano'
);


/* DATOS DE TABLA RESENAS */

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
),
(
    'Camila',
    'Ideal para relajarse',
    'El patio es muy agradable y las opciones saludables son excelentes.',
    4,
    5,
    '2026-11-20'
),
(
    'Diego',
    'Un lugar para leer',
    'Muy buena seleccion de libros y un ambiente tranquilo.',
    5,
    4,
    '2026-11-21'
),
(
    'Valentina',
    'Cafe excelente',
    'Se nota la calidad del cafe y la pasteleria es muy buena.',
    6,
    5,
    '2026-11-22'
),
(
    'Tomas',
    'Muy rico todo',
    'La pastafrola y los alfajores son muy recomendables.',
    7,
    4,
    '2026-11-23'
),
(
    'Florencia',
    'Buena cafeteria',
    'El cafe es muy rico y el lugar esta muy bien ambientado.',
    8,
    4,
    '2026-11-24'
),
(
    'Nicolas',
    'Excelente patio',
    'Un espacio muy lindo para tomar algo al aire libre.',
    9,
    5,
    '2026-11-25'
),
(
    'Agustina',
    'Muy recomendable',
    'Buena atencion y productos frescos.',
    4,
    4,
    '2026-11-26'
),
(
    'Federico',
    'Ambiente acogedor',
    'Ideal para pasar la tarde tomando un cafe y leyendo.',
    5,
    5,
    '2026-11-27'
),
(
    'Mariana',
    'Volveria',
    'Muy buena experiencia y precios razonables.',
    8,
    4,
    '2026-11-28'
);
