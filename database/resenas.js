import pool from "../backend/db.js";

/// Devuelve todas las filas de la tabla resenas ordenadas por id
export async function getResenas() {
  const resultado = await pool.query("SELECT * FROM resenas ORDER BY id");
  return resultado.rows;
}

// Inserta una nueva reesena en la tabla resenas y devuelve la fila insertada
export async function agregarResena(nombre, titulo, descripcion, id_cafeteria, valoracion, fecha) {
    const resultado = await pool.query(
        "INSERT INTO resenas (nombre_usuario, titulo, descripcion, id_cafeteria, valoracion, fecha) \
        VALUES ($1, $2, $3, $4, $5, $6) \
        RETURNING *",
        [nombre, titulo, descripcion, id_cafeteria, valoracion, fecha]
    );

    return resultado.rows[0];
}

// Elimina una reseña por id y devuelve la fila eliminada
export async function eliminarResena(id){
    const resultado = await pool.query("DELETE FROM resenas WHERE id = $1 RETURNING *", [id]);
    return resultado.rows[0];
}