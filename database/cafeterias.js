import pool from "../backend/db.js";

// Obtener todas las cafeterías
export async function getCafeterias() {
    const resultado = await pool.query(
        "SELECT * FROM cafeterias ORDER BY id"
    );

    return resultado.rows;
}

// Obtener una cafetería por ID
export async function getCafeteriaPorId(id) {
    const resultado = await pool.query(
        "SELECT * FROM cafeterias WHERE id = $1",
        [id]
    );

    return resultado.rows[0];
}

// Agregar una cafetería
export async function agregarCafeteria(
    nombre, descripcion, telefono, tipo,
    ubicacion, horario_apertura, horario_cierre
) {
    const resultado = await pool.query(
        `INSERT INTO cafeterias (
            nombre, descripcion, telefono, tipo,
            ubicacion, horario_apertura, horario_cierre
        ) VALUES ($1, $2, $3, $4, $5, $6, $7)
        RETURNING *`,
        [
            nombre, descripcion, telefono, tipo,
            ubicacion, horario_apertura, horario_cierre
        ]
    );

    return resultado.rows[0];
}

// Modificar una cafetería
export async function modificarCafeteria(
    id, nombre, descripcion, telefono, tipo,
    ubicacion, horario_apertura, horario_cierre
) {
    const resultado = await pool.query(
        `UPDATE cafeterias
        SET nombre = $1,
            descripcion = $2,
            telefono = $3,
            tipo = $4,
            ubicacion = $5,
            horario_apertura = $6,
            horario_cierre = $7
        WHERE id = $8
        RETURNING *`,
        [
            nombre, descripcion, telefono, tipo,
            ubicacion, horario_apertura, horario_cierre, id
        ]
    );

    return resultado.rows[0];
}

// Eliminar una cafetería
export async function eliminarCafeteria(id) {
    const resultado = await pool.query(
        "DELETE FROM cafeterias WHERE id = $1 RETURNING *",
        [id]
    );

    return resultado.rows[0];
}

// Comprobar si existe una cafetería
export async function existeCafeteria(id) {
    const resultado = await pool.query(
        "SELECT id FROM cafeterias WHERE id = $1",
        [id]
    );

    return resultado.rows.length > 0;
}
