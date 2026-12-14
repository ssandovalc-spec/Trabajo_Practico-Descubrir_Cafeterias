// Elementos del HTML
const listaProductos = document.getElementById("lista-productos");
const filtroCategoria = document.getElementById("filtroCategoria");

// Almacena los productos de la cafeteria
let productosCafeteria = [];

// Obtiene el ID de la Cafeteria
const parametros = new URLSearchParams(window.location.search);
const idCafeteria = Number(parametros.get("id"));


// Elementos de información de la cafetería
const nombreCafeteria = document.getElementById("nombre-cafeteria");
const descripcionCafeteria = document.getElementById("descripcion-cafeteria");
const ubicacionCafeteria = document.getElementById("ubicacion-cafeteria");
const horarioCafeteria = document.getElementById("horario-cafeteria");
const tipoCafeteria = document.getElementById("tipo-cafeteria");

// Obtener los datos de la cafetería seleccionada
async function obtenerDatosCafeteria() {
    if (!Number.isInteger(idCafeteria) || idCafeteria <= 0) {
        throw new Error("No se especificó una cafetería válida.");
    }

    const respuesta = await fetch("/cafeterias");

    if (!respuesta.ok) {
        throw new Error("No se pudieron obtener las cafeterías.");
    }

    const cafeterias = await respuesta.json();

    const cafeteria = cafeterias.find(
        cafeteria => cafeteria.id === idCafeteria
    );

    if (!cafeteria) {
        throw new Error("No se encontró la cafetería.");
    }

    return cafeteria;
}

// Mostrar los datos en el HTML
async function cargarDatosCafeteria() {
    try {
        const cafeteria = await obtenerDatosCafeteria();

        nombreCafeteria.textContent = cafeteria.nombre;
        descripcionCafeteria.textContent =
            cafeteria.descripcion || "Sin descripción disponible";
        ubicacionCafeteria.textContent =
            `Ubicación: ${cafeteria.ubicacion || "No especificada"}`;
        horarioCafeteria.textContent =
            `Horario: ${cafeteria.horario_apertura || "No especificado"} - ${cafeteria.horario_cierre || "No especificado"}`;
        tipoCafeteria.textContent =
            `Tipo: ${cafeteria.tipo || "No especificado"}`;

    } catch (error) {
        console.error("Error al cargar la cafetería:", error);
        nombreCafeteria.textContent = "No se pudo cargar la cafetería";
    }
}

cargarDatosCafeteria();


function filtrarProductos() {
    const categoriaSeleccionada = filtroCategoria.value;
    let productosFiltrados = productosCafeteria;

    if (categoriaSeleccionada !== "todas") {
        productosFiltrados = productosCafeteria.filter(producto => producto.categoria === categoriaSeleccionada);
    }

    cargarProductos(productosFiltrados);
}

// Obtiene los productos de la cafeteria
async function obtenerProductosCafeteria() {
    if (!Number.isInteger(idCafeteria) || idCafeteria <= 0) {
        throw new Error("No se especificó una cafetería válida.");
    }

    const respuesta = await fetch("/productos");
    if (!respuesta.ok){
        throw new Error("No se pudieron obtener los productos.");
    }

    const datos = await respuesta.json();
    const productos = datos.resultado;
    return productos.filter(producto => producto.id_cafeteria === idCafeteria);
}

// Muestra los productos de la cafeteria
function cargarProductos(productos) {
    listaProductos.innerHTML = "";

    if (productos.length === 0) {
        listaProductos.textContent = "No se encontraron productos cargados.";
        return;
    }

    productos.forEach(producto => {
        const tarjeta = document.createElement("article");
        tarjeta.classList.add("tarjeta-producto");

        const titulo = document.createElement("h3");
        titulo.textContent = producto.nombre;

        const descripcion = document.createElement("p");
        descripcion.textContent = producto.descripcion;

        const precio = document.createElement("p");
        precio.textContent = `Precio: $${producto.precio}`;

        const categoria = document.createElement("p");
        categoria.textContent = `Categoría: ${producto.categoria}`;

        const restricciones = document.createElement("p");
        restricciones.textContent = `Restricciones: ${producto.restricciones_alimentarias}`;

        tarjeta.append(titulo, descripcion, precio, categoria, restricciones);
        listaProductos.append(tarjeta);
    });
}

// Inicializa la carga de productos
async function inicializarProductos() {
    try {
        productosCafeteria = await obtenerProductosCafeteria();
        cargarProductos(productosCafeteria);
    } catch(error) {
        console.error("Error al obtener los productos:", error);
        listaProductos.textContent = "No se pudieron cargar los productos. Intentá nuevamente más tarde.";
    }
}

// Inicializacion
inicializarProductos();
filtroCategoria.addEventListener("change", filtrarProductos);
