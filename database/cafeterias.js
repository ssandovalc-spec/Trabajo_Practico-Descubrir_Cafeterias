import pool from "../backend/db.js";

// Comprobar si existe una cafetería
export async function existeCafeteria(id) {
    const resultado = await pool.query(
        "SELECT id FROM cafeterias WHERE id = $1",
        [id]
    );

    return resultado.rows.length > 0;
}
