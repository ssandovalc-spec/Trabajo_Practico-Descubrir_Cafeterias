import "dotenv/config";

//IMPORTACIONES Y CONFIG. DEL SERVIDOR
import express from "express";
import { fileURLToPath } from "node:url";
import pool from "./db.js";
import { router as resenasRouter } from "./controladores/resenas.js";
import { router as productosRouter } from "./controladores/productos.js";
import { router as cafeteriasRouter } from "./controladores/cafeterias.js";

const app = express();

app.use(express.json());
app.use("/resenas", resenasRouter);
app.use("/productos", productosRouter);
app.use("/cafeterias", cafeteriasRouter);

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



//INICIAR SERVIDOR
app.listen(port, () => {
    console.log(`Servidor funcionando en http://localhost:${port}`);
});
