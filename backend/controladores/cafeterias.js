
import express from "express";

import {
    getCafeterias,
    getCafeteriaPorId,
    agregarCafeteria,
    modificarCafeteria,
    eliminarCafeteria
} from "../../database/cafeterias.js";

export const router = express.Router();

// VALIDAR DATOS DE UNA CAFETERIA
function validarCafeteria(body) {
    if (
        body === undefined ||
        body === null ||
        typeof body !== "object" ||
        Array.isArray(body)
    ) {
        return "El body debe ser un objeto";
    }

    // Campos obligatorios
    if (
        body.nombre === undefined ||
        body.tipo === undefined
    ) {
        return "Faltan campos obligatorios";
    }

    // Nombre
    if (
        typeof body.nombre !== "string" ||
        body.nombre.trim().length === 0 ||
        body.nombre.trim().length > 100
    ) {
        return "El nombre debe ser un texto no vacío de máximo 100 caracteres";
    }

    // Descripción
    if (
        body.descripcion !== undefined &&
        body.descripcion !== null &&
        typeof body.descripcion !== "string"
    ) {
        return "La descripción debe ser un texto o null";
    }

    // Teléfono
    if (
        body.telefono !== undefined &&
        body.telefono !== null &&
        typeof body.telefono !== "string"
    ) {
        return "El teléfono debe ser un texto o null";
    }

    // Tipo
    if (
        !["pet_friendly", "tematica", "literaria", "especialidad"].includes(body.tipo)
    ) {
        return "El tipo de cafetería no es válido";
    }

    return null;
}

// VALIDAR ID
function validarId(id) {
    if (!/^[1-9]\d*$/.test(id)) {
        return "El ID debe ser un número entero positivo";
    }

    return null;
}

// OBTENER TODAS LAS CAFETERIAS
router.get("/", async (req, res) => {
    try {
        const cafeterias = await getCafeterias();

        res.json(cafeterias);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            mensaje: "Error al obtener las cafeterías"
        });
    }
});

// OBTENER UNA CAFETERIA POR ID
router.get("/:id", async (req, res) => {
    const error = validarId(req.params.id);

    if (error) {
        return res.status(400).json({ error });
    }

    try {
        const cafeteria = await getCafeteriaPorId(Number(req.params.id));

        if (!cafeteria) {
            return res.status(404).json({
                mensaje: "Cafetería no encontrada"
            });
        }

        res.json(cafeteria);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            mensaje: "Error al obtener la cafetería"
        });
    }
});

// CREAR UNA CAFETERIA
router.post("/", async (req, res) => {
    const error = validarCafeteria(req.body);

    if (error) {
        return res.status(400).json({ error });
    }

    const {
        nombre,
        descripcion,
        telefono,
        tipo,
        ubicacion,
        horario_apertura,
        horario_cierre
    } = req.body;

    try {
        const cafeteria = await agregarCafeteria(
            nombre,
            descripcion,
            telefono,
            tipo,
            ubicacion,
            horario_apertura,
            horario_cierre
        );

        res.status(201).json({
            mensaje: "Cafetería creada correctamente",
            cafeteria
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            mensaje: "Error al crear la cafetería"
        });
    }
});

// MODIFICAR UNA CAFETERIA
router.put("/:id", async (req, res) => {
    const errorId = validarId(req.params.id);

    if (errorId) {
        return res.status(400).json({ error: errorId });
    }

    const error = validarCafeteria(req.body);

    if (error) {
        return res.status(400).json({ error });
    }

    const {
        nombre,
        descripcion,
        telefono,
        tipo,
        ubicacion,
        horario_apertura,
        horario_cierre
    } = req.body;

    try {
        const cafeteria = await modificarCafeteria(
            Number(req.params.id),
            nombre,
            descripcion,
            telefono,
            tipo,
            ubicacion,
            horario_apertura,
            horario_cierre
        );

        if (!cafeteria) {
            return res.status(404).json({
                mensaje: "Cafetería no encontrada"
            });
        }

        res.json({
            mensaje: "Cafetería actualizada correctamente",
            cafeteria
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            mensaje: "Error al actualizar la cafetería"
        });
    }
});

// ELIMINAR UNA CAFETERIA
router.delete("/:id", async (req, res) => {
    const error = validarId(req.params.id);

    if (error) {
        return res.status(400).json({ error });
    }

    try {
        const cafeteria = await eliminarCafeteria(Number(req.params.id));

        if (!cafeteria) {
            return res.status(404).json({
                mensaje: "Cafetería no encontrada"
            });
        }

        res.json({
            mensaje: "Cafetería eliminada correctamente",
            cafeteria
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            mensaje: "Error al eliminar la cafetería"
        });
    }
});
