const tabla = document.getElementById("tabla-resenas");

// Abre el modal de carga de resenas
function abrirModalDeCargaResenas(){
    console.log("Abrir modal de carga de reseñas");
}

// Abre el modal de filtrado de resenas
function abrirModalDeFiltrarResenas(){
    console.log("Abrir modal de filtrado de reseñas");
}

// Abre el modal de modificacion de resenas
function abrirModalDeModificarResenas(){
    console.log("Abrir modal de modificacion de reseñas");
}

async function eliminarResena(id){
    console.log("Eliminar reseña con id: " + id);
    const data = await fetch('/resenas/eliminar', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ id: id })
    });
    const resultado = await data.json();
    console.log("Resultado de eliminar reseña: ", resultado);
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

// Carga las resenas desde el backend y las muestra en una tabla en el frontend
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