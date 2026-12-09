import pool from "../backend/db.js";

// Devuelve todos los productos ordenados por ID
export async function getProductos() {
    const resultado = await pool.query("SELECT * FROM productos ORDER BY id");

    return resultado.rows;
}

// Obtener un producto por su ID
export async function getProductoPorId(id) {
    const resultado = await pool.query("SELECT * FROM productos WHERE id = $1", [id]);
    
    return resultado.rows[0];
}

// Agregar un producto
export async function agregarProducto(nombre, descripcion, precio, categoria, id_cafeteria, restricciones_alimentarias) {
    const resultado = await pool.query(
        "INSERT INTO productos (nombre, descripcion, precio, categoria, id_cafeteria, restricciones_alimentarias) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
        [nombre, descripcion, precio, categoria, id_cafeteria, restricciones_alimentarias]
    );

    return resultado.rows[0];
}

// Modificar un producto
export async function modificarProducto(id, nombre, descripcion, precio, categoria, id_cafeteria, restricciones_alimentarias) {
    const resultado = await pool.query(
        "UPDATE productos SET nombre = $1, descripcion = $2, precio = $3, categoria = $4, id_cafeteria = $5, restricciones_alimentarias = $6 WHERE id = $7 RETURNING *",
        [nombre, descripcion, precio, categoria, id_cafeteria, restricciones_alimentarias, id]);

    return resultado.rows[0];
}

// Eliminar un producto
export async function eliminarProducto(id) {
    const resultado = await pool.query("DELETE FROM productos WHERE id = $1 RETURNING *", [id]);

    return resultado.rows[0];
}

//TODO: Tal vez estaria bueno mover esto a database/cafeterias.js y exportarlo para que pueda ser usado en productos y resenas
// Comprobar si existe cafeteria
export async function existeCafeteria(id) {
    const resultado = await pool.query("SELECT id FROM cafeterias WHERE id = $1", [id]);

    return resultado.rows.length > 0;
}
