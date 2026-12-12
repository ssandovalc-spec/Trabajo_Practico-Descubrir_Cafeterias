const contenedor = document.getElementById("contenedor-cafeterias");

// OBTENER TODAS LAS CAFETERIAS
async function cargarCafeterias() {
    try {
        const respuesta = await fetch("http://localhost:3000/cafeterias");

        if (!respuesta.ok) {
            throw new Error("No se pudieron cargar las cafeterías");
        }

        const cafeterias = await respuesta.json();

        mostrarCafeterias(cafeterias);

    } catch (error) {
        console.error("Error:", error);
    }
}

// MOSTRAR LAS CAFETERIAS EN EL HTML
function mostrarCafeterias(cafeterias) {
    contenedor.innerHTML = "";

    cafeterias.forEach(cafeteria => {
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("tarjeta-cafeteria");

        // Nombre
        const nombre = document.createElement("h3");
        nombre.textContent = cafeteria.nombre;

        // Descripción
        const descripcion = document.createElement("p");
        descripcion.textContent = cafeteria.descripcion || "Sin descripción disponible";

        // Ubicación
        const ubicacion = document.createElement("p");
        ubicacion.textContent = `Ubicación: ${cafeteria.ubicacion || "No especificada"}`;

        // Tipo
        const tipo = document.createElement("p");
        tipo.textContent = `Tipo: ${cafeteria.tipo}`;

        // Horarios
        const horario = document.createElement("p");
        horario.textContent =
            `Horario: ${cafeteria.horario_apertura || "No especificado"} - ${cafeteria.horario_cierre || "No especificado"}`;

        tarjeta.appendChild(nombre);
        tarjeta.appendChild(descripcion);
        tarjeta.appendChild(ubicacion);
        tarjeta.appendChild(tipo);
        tarjeta.appendChild(horario);

        contenedor.appendChild(tarjeta);
    });
}

cargarCafeterias();