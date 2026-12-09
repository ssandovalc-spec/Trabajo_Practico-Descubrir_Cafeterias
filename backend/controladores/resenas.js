import express from "express";
import { getResenas, agregarResena, eliminarResena } from "../../database/resenas.js";

export const router = express.Router();

function validarResena(body) {
  if (body === undefined) {
    return "falta el body";
  }
  //nombre, titulo, descripcion, id_cafeteria, valoracion, fecha
  if (body.nombre === undefined || body.titulo === undefined || body.descripcion === undefined || body.id_cafeteria === undefined || body.valoracion === undefined || body.fecha === undefined) {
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

  if (typeof body.valoracion !== "number" || body.valoracion < 0 || body.valoracion > 5) {
    return "valoracion debe ser un número entre 0 y 5";
  }

  if (typeof body.fecha !== "string") {
    return "fecha debe ser un texto";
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

    const resena = await agregarResena(req.body.nombre, req.body.titulo, req.body.descripcion, req.body.id_cafeteria, req.body.valoracion, req.body.fecha);
    res.status(201).json({ resultado: resena });
});


// Actualizar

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
