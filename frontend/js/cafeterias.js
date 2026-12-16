const contenedor = document.getElementById("contenedor-cafeterias");

// OBTENER TODAS LAS CAFETERIAS
async function cargarCafeterias() {
    try {
        const respuesta = await fetch("/cafeterias");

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
        const enlace = document.createElement("a");
        enlace.href = `detalle_cafeteria.html?id=${cafeteria.id}`;
        enlace.classList.add("enlace-cafeteria");

        const tarjeta = document.createElement("div");
        tarjeta.classList.add("tarjeta-cafeteria");

        const nombre = document.createElement("h3");
        nombre.textContent = cafeteria.nombre;

        const descripcion = document.createElement("p");
        descripcion.textContent = cafeteria.descripcion || "Sin descripción disponible";

        const ubicacion = document.createElement("p");
        ubicacion.textContent = `Ubicación: ${cafeteria.ubicacion || "No especificada"}`;

        const tipo = document.createElement("p");
        tipo.textContent = `Tipo: ${cafeteria.tipo}`;

        const horario = document.createElement("p");
        horario.textContent =
            `Horario: ${cafeteria.horario_apertura || "No especificado"} - ${cafeteria.horario_cierre || "No especificado"}`;

        tarjeta.append(nombre, descripcion, ubicacion, tipo, horario);
        enlace.appendChild(tarjeta);
        contenedor.appendChild(enlace);
    });
}


cargarCafeterias();
