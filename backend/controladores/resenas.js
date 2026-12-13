import express from "express";
import { getResenas, agregarResena, eliminarResena, modificarResena } from "../../database/resenas.js";
import { existeCafeteria } from "../../database/cafeterias.js";

export const router = express.Router();

function validarResena(body) {
  if (body === undefined) {
    return "falta el body";
  }
  // nombre, titulo, descripcion, id_cafeteria, valoracion
  if (body.nombre === undefined || body.titulo === undefined || body.descripcion === undefined || body.id_cafeteria === undefined || body.valoracion === undefined) {
    return "todos los campos son obligatorios";
  }

  if (typeof body.nombre !== "string" || body.nombre.trim().length > 50) {
    return "nombre debe ser un texto de maximo 50 caracteres";
  }

  if (typeof body.titulo !== "string" || body.titulo.trim().length > 100) {
    return "titulo debe ser un texto de maximo 100 caracteres";
  }

  if (typeof body.descripcion !== "string") {
    return "descripcion debe ser un texto";
  }

  const id_cafeteria = Number(body.id_cafeteria);

  if (isNaN(id_cafeteria) || id_cafeteria <= 0) {
    return "id_cafeteria debe ser un número mayor a 0";
  }

  if (!Number.isInteger(body.valoracion) || body.valoracion < 1 || body.valoracion > 5) {
    return "valoracion debe ser un número entero entre 1 y 5";
  }

  return null;
}

// Comprobar si existe la cafetería
async function validarCafeteria(id) {
  const existe = await existeCafeteria(id);
  if (!existe) {
  return "La cafeteria indicada no existe";
  }

  return null;
}

// Consultar
router.get("/", async (req, res) => {
    const resenas = await getResenas();
    res.json({ resultado: resenas });
});

// Agregar
router.post("/", async (req, res) => {
    const error = validarResena(req.body);
    if (error) {
        res.status(400).json({ error });
        return;
    }

    const resena = await agregarResena(req.body.nombre, req.body.titulo, req.body.descripcion, req.body.id_cafeteria, req.body.valoracion);
    res.status(201).json({ resultado: resena });
});

// Modificar una reseña por id
router.put("/:id", async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: "ID debe ser un numero entero positivo" });
    }

    const error = validarResena(req.body);
    if (error) {
        return res.status(400).json({ error });
    }

    const errorCafeteria= await validarCafeteria(req.body.id_cafeteria);
    if (errorCafeteria) {
        return res.status(400).json({ error: errorCafeteria});
    }

    const {nombre, titulo, descripcion, id_cafeteria, valoracion} = req.body;
    const resena = await modificarResena(id, nombre, titulo, descripcion, id_cafeteria, valoracion);

    if (!resena) {
        return res.status(404).json({ error: "Reseña no encontrada" });
    }

    res.json({ resultado: resena});
});

// Eliminar una resena por id
router.post("/eliminar", async (req, res) => {
    const id = req.body.id;
    if (id === undefined) {
        res.status(400).json({ error: "falta el id" });
        return;
    }
    const resultado = await eliminarResena(id);
    res.json({ resultado });
  }
);
