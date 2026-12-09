import express from "express";
import { getProductos, getProductoPorId, agregarProducto, existeCafeteria, modificarProducto, eliminarProducto } from "../../database/productos.js";

export const router = express.Router();

function validarProducto(body) {
    if (body === undefined) {
        return "Falta el body";
    }

    // Verificar que esten los campos obligatorios
    if (body.nombre === undefined || body.precio === undefined || body.categoria === undefined || body.id_cafeteria === undefined || body.restricciones_alimentarias === undefined) {
        return "Faltan campos obligatorios";
    }

    // Validar nombre
    if (typeof body.nombre !== "string" || body.nombre.trim().length === 0 || body.nombre.trim().length > 100) {
        return "Nombre debe ser un texto no vacio de maximo 100 caracteres";
    }

    // Validar descripcion
    if (body.descripcion !== undefined && body.descripcion !== null && typeof body.descripcion !== "string") {
        return "Descripcion debe ser un texto o null";
    }

    // Validar precio
    if (typeof body.precio !== "number" || !Number.isFinite(body.precio) || body.precio < 0  || body.precio > 9999.99) {
        return "Precio debe ser un numero entre 0 y 9999.99";
    }

    // Validar categoria
    if (!["bebida", "postre", "acompanamiento"].includes(body.categoria)) {
        return "Categoria no valida";
    }

    // Validar ID  de cafeteria
    if (!Number.isInteger(body.id_cafeteria) || body.id_cafeteria <= 0) {
        return "id_cafeteria debe ser un numero entero positivo";
    }

    // Validar restricciones alimentarias
    if (!["vegetariano", "vegano", "apto_celiacos", "ninguna"].includes(body.restricciones_alimentarias)) {
        return "Restricciones alimentarias no validas";
    }

    return null;
}

// TODO: Tal vez estaria bueno mover esto a database/cafeterias.js y exportarlo para que pueda ser usado en productos y resenas
export async function validarCafeteria(id) {
    const existe = await existeCafeteria(id);
    
    if (!existe) {
        return "La cafeteria indicada no existe";
    }

    return null;
}

// Consultar todos los productoss
router.get("/", async (req, res) => {
    const productos = await getProductos();

    res.json({ resultado: productos});
});

// Consultar un producto por su ID
router.get("/:id", async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: "ID debe ser un numero entero positivo" });
    }

    const producto = await getProductoPorId(id);
    if (!producto) {
        return res.status(404).json({ error: "Producto no encontrado"});
    }

    res.json({ resultado: producto})
});

// Agregar un producto
router.post("/", async (req, res) => {
    const error = validarProducto(req.body);
    if (error) {
        return res.status(400).json({ error });
    }

    const errorCafeteria= await validarCafeteria(req.body.id_cafeteria);
    if (errorCafeteria) {
        return res.status(400).json({ error: errorCafeteria});
    }

    const {nombre, descripcion, precio, categoria, id_cafeteria, restricciones_alimentarias} = req.body;
    const producto = await agregarProducto(nombre, descripcion, precio, categoria, id_cafeteria, restricciones_alimentarias);

    res.status(201).json({ resultado: producto});
});

// Modificar un producto
router.put("/:id", async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: "ID debe ser un numero entero positivo" });
    }

    const error = validarProducto(req.body);
    if (error) {
        return res.status(400).json({ error });
    }

    const errorCafeteria= await validarCafeteria(req.body.id_cafeteria);
    if (errorCafeteria) {
        return res.status(400).json({ error: errorCafeteria});
    }

    const {nombre, descripcion, precio, categoria, id_cafeteria, restricciones_alimentarias} = req.body;
    const producto = await modificarProducto(id, nombre, descripcion, precio, categoria, id_cafeteria, restricciones_alimentarias);

    if (!producto) {
        return res.status(404).json({ error: "Producto no encontrado" });
    }

    res.json({ resultado: producto});
});

// Eliminar un producto
router.delete("/:id", async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: "ID debe ser un numero entero positivo"});
    }

    const producto = await eliminarProducto(id);
    if(!producto) {
        return res.status(404).json({ error: "Producto no encontrado"});
    }

    res.json({ resultado: producto});
});
