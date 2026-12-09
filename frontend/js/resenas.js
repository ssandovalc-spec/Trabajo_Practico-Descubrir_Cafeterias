const tabla = document.getElementById("tabla-resenas");

// Muestra un loader mientras se carga la información
const mostrarLoader = () => {
    const loader = document.getElementById("loader");
    loader.showModal();
}

// Oculta el loader cuando se termina de cargar la información
const ocultarLoader = () => {
    const loader = document.getElementById("loader");
    loader.close();
}

// Agrega una reseña al backend y devuelve el resultado de la operación
const agregarResenaDesdeFormulario = async (event) => {
    const nombre = event.target["nombre-usuario"].value;
    const titulo = event.target.titulo.value;
    const descripcion = event.target.descripcion.value;
    const id_cafeteria = Number(event.target.cafeteria.value);
    const valoracion = Number(event.target.valoracion.value);
    mostrarLoader();
    const bodyData = {
        nombre,
        titulo,
        descripcion,
        id_cafeteria,
        valoracion
    };
    //console.log("Agregando reseña: ", bodyData);
    try{
        const data = await fetch("/resenas/", {
        method: "POST",
        headers: {
            'Content-Type': 'application/json'
        },
        body : JSON.stringify(bodyData)
        });
        const resultado = await data.json();
        if (!data.ok) {
            throw new Error(resultado.error || "No se pudo agregar la reseña");
        }
        document.getElementById("modalDeCargaResenas").close();
        await cargarResenas();
    } catch (error) {
        console.error("Error al agregar reseña: ", error);
    } finally {
        ocultarLoader();
    }
}

document.getElementById("formDeCargaResenas").addEventListener("submit", agregarResenaDesdeFormulario);

// Abre el modal de carga de resenas
function abrirModalDeCargaResenas(){
    const dialog = document.getElementById("modalDeCargaResenas");
    dialog.showModal();
}

// Abre el modal de filtrado de resenas
function abrirModalDeFiltrarResenas(){
    console.log("Abrir modal de filtrado de reseñas");
}

// Abre el modal de modificacion de resenas
function abrirModalDeModificarResenas(){
    console.log("Abrir modal de modificacion de reseñas");
}

// Elimina una reseña por id y devuelve el resultado de la operación
async function eliminarResena(id){
    //console.log("Eliminar reseña con id: " + id);
    const data = await fetch('/resenas/eliminar', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ id: id })
    });
    const resultado = await data.json();
    //console.log("Resultado de eliminar reseña: ", resultado);
    return resultado;
}

// Elimina una reseña por id y recarga la tabla de reseñas
async function eliminarResenaDesdeBotonTablaResenas(id){
    await eliminarResena(id);
    await cargarResenas();
}

// Agrega una reseña a la tabla de reseñas en el frontend
function agregarResenaATabla(id, nombre, titulo, descripcion, id_cafeteria, valoracion, fecha){
    //console.log({id, nombre, titulo, descripcion, id_cafeteria, valoracion, fecha});
    let div = document.createElement("div");
    div.id = id;
    div.className = "resena";
    div.innerHTML = `
        <h3>${titulo}</h3>
        <p><strong>Nombre:</strong> ${nombre}</p>
        <p><strong>Descripción:</strong> ${descripcion}</p>
        <p><strong>ID Cafetería:</strong> ${id_cafeteria}</p>
        <p><strong>Valoración:</strong> ${valoracion}</p>
        <p><strong>Fecha:</strong> ${fecha}</p>
        <button onclick="abrirModalDeModificarResenas()"> Modificar </button>
        <button onclick="eliminarResenaDesdeBotonTablaResenas(${id})"> Eliminar </button>
    `;
    tabla.appendChild(div);
}

// Carga todas las resenas desde el backend y las muestra en una tabla en el frontend
async function cargarResenas() {
    let resenas = await fetch('/resenas');
    resenas = await resenas.json();
    resenas = resenas.resultado;
    tabla.style.gridTemplateRows = `repeat(${resenas.length}, 1fr)`;
    tabla.innerHTML = "";
    resenas.forEach(resena => {
        agregarResenaATabla(resena.id, resena.nombre_usuario, resena.titulo, resena.descripcion, resena.id_cafeteria, resena.valoracion, resena.fecha);
    });
}

cargarResenas();