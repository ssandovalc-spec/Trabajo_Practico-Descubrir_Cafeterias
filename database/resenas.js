import pool from "../backend/db.js";

/// Devuelve todas las filas de la tabla resenas ordenadas por id
export async function getResenas() {
  const resultado = await pool.query("SELECT * FROM resenas ORDER BY id");
  return resultado.rows;
}

// Inserta una nueva reesena en la tabla resenas y devuelve la fila insertada
export async function agregarResena(nombre, titulo, descripcion, id_cafeteria, valoracion) {
    const resultado = await pool.query(
        "INSERT INTO resenas (nombre_usuario, titulo, descripcion, id_cafeteria, valoracion) \
        VALUES ($1, $2, $3, $4, $5) \
        RETURNING *",
        [nombre, titulo, descripcion, id_cafeteria, valoracion]
    );

    return resultado.rows[0];
}

// Elimina una reseña por id y devuelve la fila eliminada
export async function eliminarResena(id){
    const resultado = await pool.query("DELETE FROM resenas WHERE id = $1 RETURNING *", [id]);
    return resultado.rows[0];
}

// Modificar una reseña por id
export async function modificarResena(id, nombre, titulo, descripcion, id_cafeteria, valoracion) {
    const resultado = await pool.query(
        "UPDATE resenas SET nombre_usuario = $1, titulo = $2, descripcion = $3, id_cafeteria = $4, valoracion = $5 WHERE id = $6 RETURNING *",
        [nombre, titulo, descripcion, id_cafeteria, valoracion, id]);
    return resultado.rows[0];
}