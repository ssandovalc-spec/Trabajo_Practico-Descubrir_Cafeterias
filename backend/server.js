import "dotenv/config";

//IMPORTACIONES Y CONFIG. DEL SERVIDOR
import express from "express";
import { fileURLToPath } from "node:url";
import pool from "./db.js";
import { router as resenasRouter } from "./controladores/resenas.js"

const app = express();

app.use(express.json());
app.use("/resenas", resenasRouter);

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


// ==============
// CRUD DE PRODUCTOS
// ==============

//OBTENER TODOS LOS PRODUCTOS
app.get("/productos", async (req, res) => {

    try {
        const resultado = await pool.query("SELECT * FROM productos");
    
    res.json(resultado.rows);
    }

    catch (error) {
        console.error(error);

        res.status(500).json({
            mensaje: "Error al obtener los productos"
        });
    }
});


//OBTENER UN PRODUCTO POR ID
app.get("/productos/:id", async (req, res) => {
    const id = parseInt(req.params.id);

    try {
        const resultado = await pool.query("SELECT * FROM productos WHERE id=$1", [id]);

        if (resultado.rows.length === 0) {
            return res.status(404).json({
                mensaje: "producto no encontrado"
            });
        }

        res.json(resultado.rows[0]);
    }

    catch (error) {
        console.error(error);

        res.status(500).json({
            mensaje: "Error al obtener el producto"
        });
    }
});

//CREAR UN PRODUCTO
app.post("/productos", async (req, res) => {
    const {
        nombre, 
        descripcion, 
        precio, 
        categoria, 
        id_cafeteria, 
        restricciones_alimentarias, 
        } = req.body;

    try {
        const resultado = await pool.query(
            `INSERT INTO productos (
                nombre, 
                descripcion, 
                precio, 
                categoria, 
                id_cafeteria, 
                restricciones_alimentarias 
            ) VALUES ($1, $2, $3, $4, $5, $6)
            RETURNING *`,
            [
                nombre, 
                descripcion, 
                precio, 
                categoria, 
                id_cafeteria, 
                restricciones_alimentarias
            ]
        );

        res.status(201).json({
            mensaje: "producto creado correctamente",
            producto: resultado.rows[0]
        });
    }

    catch (error) {
        console.error(error);

        res.status(500).json({
            mensaje: "Error al crear el producto"
        });
    }
});


//MODIFICAR UN PRODUCTO
app.put("/productos/:id", async (req, res) => {
    const id = parseInt(req.params.id);

    const {
        nombre, 
        descripcion, 
        precio, 
        categoria, 
        id_cafeteria, 
        restricciones_alimentarias
    } = req.body;

    try {
        const resultado = await pool.query(
            `UPDATE productos
            SET nombre = $1,
                descripcion = $2,
                precio = $3,
                categoria = $4,
                id_cafeteria = $5,
                restricciones_alimentarias = $6
            WHERE id = $7
            RETURNING *`,
            [
                nombre, 
                descripcion, 
                precio, 
                categoria, 
                id_cafeteria, 
                restricciones_alimentarias,
                id
            ]
        );

        if (resultado.rows.length === 0) {
            return res.status(404).json({
                mensaje: "Producto no encontrado"
            });
        }

        res.json({
            mensaje: "Producto actualizado correctamente",
            producto: resultado.rows[0]
        });
    }

    catch (error) {
        console.error(error);

        res.status(500).json({
            mensaje: "Error al actualizar el producto"
        });
    }
});


//BORRAR UN PRODUCTO
app.delete("/productos/:id", async (req, res) => {
    const id = parseInt(req.params.id);

    try {
        const resultado = await pool.query(
            "DELETE FROM productos WHERE id = $1 RETURNING *",
            [id]
        );

        if (resultado.rows.length === 0) {
            return res.status(404).json({
                mensaje: "Producto no encontrado"
            });
        }

        res.json({
            mensaje: "Producto eliminado correctamente",
            producto: resultado.rows[0]
        });
    }

    catch (error) {
        console.error(error);

        res.status(500).json({
            mensaje: "Error al eliminar el producto"
        });
    }
});


// ==============
// CRUD DE RESENAS
// ==============

//OBTENER TODAS LAS RESENAS
app.get("/resenas", async (req, res) => {

    try {
        const resultado = await pool.query("SELECT * FROM resenas");
    
    res.json(resultado.rows);
    }

    catch (error) {
        console.error(error);

        res.status(500).json({
            mensaje: "Error al obtener las resenas"
        });
    }
});


//OBTENER UNA RESENA POR ID
app.get("/resenas/:id", async (req, res) => {
    const id = parseInt(req.params.id);

    try {
        const resultado = await pool.query("SELECT * FROM resenas WHERE id=$1", [id]);

        if (resultado.rows.length === 0) {
            return res.status(404).json({
                mensaje: "resena no encontrada"
            });
        }

        res.json(resultado.rows[0]);
    }

    catch (error) {
        console.error(error);

        res.status(500).json({
            mensaje: "Error al obtener la resena"
        });
    }
});

//CREAR UNA RESENA
app.post("/resenas", async (req, res) => {
    const {
        nombre_usuario, 
        titulo, 
        descripcion, 
        id_cafeteria, 
        valoracion
        } = req.body;

    try {
        const resultado = await pool.query(
            `INSERT INTO resenas (
                nombre_usuario, 
                titulo, 
                descripcion, 
                id_cafeteria, 
                valoracion 
            ) VALUES ($1, $2, $3, $4, $5)
            RETURNING *`,
            [
                nombre_usuario, 
                titulo, 
                descripcion, 
                id_cafeteria, 
                valoracion
            ]
        );

        res.status(201).json({
            mensaje: "resena creada correctamente",
            resena: resultado.rows[0]
        });
    }

    catch (error) {
        console.error(error);

        res.status(500).json({
            mensaje: "Error al crear la resena"
        });
    }
});


//MODIFICAR UNA RESENA
app.put("/resenas/:id", async (req, res) => {
    const id = parseInt(req.params.id);

    const {
        nombre_usuario, 
        titulo, 
        descripcion, 
        id_cafeteria, 
        valoracion
    } = req.body;

    try {
        const resultado = await pool.query(
            `UPDATE resenas
            SET nombre_usuario = $1,
                titulo = $2,
                descripcion = $3,
                id_cafeteria = $4,
                valoracion = $5
            WHERE id = $6
            RETURNING *`,
            [
                nombre_usuario, 
                titulo, 
                descripcion, 
                id_cafeteria, 
                valoracion,
                id
            ]
        );

        if (resultado.rows.length === 0) {
            return res.status(404).json({
                mensaje: "resena no encontrada"
            });
        }

        res.json({
            mensaje: "Resena actualizada correctamente",
            resena: resultado.rows[0]
        });
    }

    catch (error) {
        console.error(error);

        res.status(500).json({
            mensaje: "Error al actualizar la resena"
        });
    }
});


//BORRAR UNA RESENA
app.delete("/resenas/:id", async (req, res) => {
    const id = parseInt(req.params.id);

    try {
        const resultado = await pool.query(
            "DELETE FROM resenas WHERE id = $1 RETURNING *",
            [id]
        );

        if (resultado.rows.length === 0) {
            return res.status(404).json({
                mensaje: "Resena no encontrada"
            });
        }

        res.json({
            mensaje: "Resena eliminada correctamente",
            resena: resultado.rows[0]
        });
    }

    catch (error) {
        console.error(error);

        res.status(500).json({
            mensaje: "Error al eliminar la resena"
        });
    }
});


//INICIAR SERVIDOR
app.listen(port, () => {
    console.log(`Servidor funcionando en http://localhost:${port}`);
});

