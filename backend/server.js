import "dotenv/config";

//IMPORTACIONES Y CONFIG. DEL SERVIDOR
import express from "express";
import { fileURLToPath } from "node:url";
import pool from "./db.js";
import { router as resenasRouter } from "./controladores/resenas.js";
import { router as productosRouter } from "./controladores/productos.js";

const app = express();

app.use(express.json());
app.use("/resenas", resenasRouter);
app.use("/productos", productosRouter);

const port = 3000;

//RUTA PRINCIPAL
app.get("/", (req, res) => {
    // Envia el archivo index.html al navegador
    res.sendFile(fileURLToPath(new URL("../frontend/index.html", import.meta.url)));
});

// Agrega los archivos estáticos de la carpeta frontend para que puedan ser accedidos desde el navegador
app.use(express.static(fileURLToPath(new URL("../frontend", import.meta.url))));

// ==============
// CRUD DE CAFETERIAS
// ==============

//OBTENER TODAS LAS CAFETERIAS
app.get("/cafeterias", async (req, res) => {

    try {
        const resultado = await pool.query("SELECT * FROM cafeterias");
    
    res.json(resultado.rows);
    }

    catch (error) {
        console.error(error);

        res.status(500).json({
            mensaje: "Error al obtener las cafeterias"
        });
    }
});

//OBTENER UNA CAFETERIA POR ID
app.get("/cafeterias/:id", async (req, res) => {
    const id = parseInt(req.params.id);

    try {
        const resultado = await pool.query("SELECT * FROM cafeterias WHERE id=$1", [id]);

        if (resultado.rows.length === 0) {
            return res.status(404).json({
                mensaje: "Cafeteria no encontrada"
            });
        }

        res.json(resultado.rows[0]);
    }

    catch (error) {
        console.error(error);

        res.status(500).json({
            mensaje: "Error al obtener la cafeteria"
        });
    }
});

//CREAR UNA CAFETERIA
app.post("/cafeterias", async (req, res) => {
    const {
        nombre, 
        descripcion, 
        telefono, 
        tipo, 
        ubicacion, 
        horario_apertura, 
        horario_cierre} = req.body;

    try {
        const resultado = await pool.query(
            `INSERT INTO cafeterias (
                nombre,
                descripcion,
                telefono,
                tipo,
                ubicacion,
                horario_apertura,
                horario_cierre  
            ) VALUES ($1, $2, $3, $4, $5, $6, $7)
            RETURNING *`,
            [
                nombre, 
                descripcion, 
                telefono, 
                tipo, 
                ubicacion, 
                horario_apertura, 
                horario_cierre
            ]
        );

        res.status(201).json({
            mensaje: "Cafeteria creada correctamente",
            cafeteria: resultado.rows[0]
        });
    }

    catch (error) {
        console.error(error);

        res.status(500).json({
            mensaje: "Error al crear la cafeteria"
        });
    }
}); 

//MODIFICAR UNA CAFETERIA
app.put("/cafeterias/:id", async (req, res) => {
    const id = parseInt(req.params.id);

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
                nombre,
                descripcion,
                telefono,
                tipo,
                ubicacion,
                horario_apertura,
                horario_cierre,
                id
            ]
        );

        if (resultado.rows.length === 0) {
            return res.status(404).json({
                mensaje: "Cafeteria no encontrada"
            });
        }

        res.json({
            mensaje: "Cafeteria actualizada correctamente",
            cafeteria: resultado.rows[0]
        });
    }

    catch (error) {
        console.error(error);

        res.status(500).json({
            mensaje: "Error al actualizar la cafeteria"
        });
    }
});


//BORRAR UNA CAFETERIA
app.delete("/cafeterias/:id", async (req, res) => {
    const id = parseInt(req.params.id);

    try {
        const resultado = await pool.query(
            "DELETE FROM cafeterias WHERE id = $1 RETURNING *",
            [id]
        );

        if (resultado.rows.length === 0) {
            return res.status(404).json({
                mensaje: "Cafeteria no encontrada"
            });
        }

        res.json({
            mensaje: "Cafeteria eliminada correctamente",
            cafeteria: resultado.rows[0]
        });
    }

    catch (error) {
        console.error(error);

        res.status(500).json({
            mensaje: "Error al eliminar la cafeteria"
        });
    }
});

//INICIAR SERVIDOR
app.listen(port, () => {
    console.log(`Servidor funcionando en http://localhost:${port}`);
});
