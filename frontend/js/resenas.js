// Abre el modal de carga de resenas
function abrirModalDeCargaResenas(){
    console.log("Abrir modal de carga de reseñas");
}

function agregarResenaATabla(resena) {
    console.log(resena);
}

// Carga las resenas desde el backend y las muestra en una tabla en el frontend
async function cargarResenas() {
    let resenas = await fetch('/resenas');
    resenas = await resenas.json();
    resenas = resenas.resultado;
    resenas.forEach(resena => {
        agregarResenaATabla(resena);
    });
}

cargarResenas();