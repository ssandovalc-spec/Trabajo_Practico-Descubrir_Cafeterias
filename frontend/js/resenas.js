const tabla = document.getElementById("tabla-resenas");

// Abre el modal de carga de resenas
function abrirModalDeCargaResenas(){
    console.log("Abrir modal de carga de reseñas");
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
    `;
    tabla.appendChild(div);
}

// Carga las resenas desde el backend y las muestra en una tabla en el frontend
async function cargarResenas() {
    let resenas = await fetch('/resenas');
    resenas = await resenas.json();
    resenas = resenas.resultado;
    tabla.style.gridTemplateRows = `repeat(${resenas.length}, 1fr)`;
    resenas.forEach(resena => {
        agregarResenaATabla(resena.id, resena.nombre_usuario, resena.titulo, resena.descripcion, resena.id_cafeteria, resena.valoracion, resena.fecha);
    });
}

cargarResenas();