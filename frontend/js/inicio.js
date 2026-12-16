const contenedor = document.getElementById("cafeterias-destacadas");
const botonSorprendeme = document.getElementById("btnSorprendeme");
const resultadoAleatorio = document.getElementById("resultado-aleatorio");

let cafeteriasDisponibles = [];

// Obtiene las ccafeterias
async function cargarCafeterias() {
    try {
        const respuesta = await fetch("/cafeterias");

        if (!respuesta.ok) {
            throw new Error("No se pudieron cargar las cafeterías");
        }

        cafeteriasDisponibles = await respuesta.json();

        mostrarDestacadas(cafeteriasDisponibles.slice(0, 3));

    } catch (error) {
        console.error("Error:", error);
        contenedor.textContent = "No se pudieron cargar las cafeterías.";
    }
}

// Muestra las primeras tres cafeterias
function mostrarDestacadas(cafeterias) {
    contenedor.innerHTML = "";

    cafeterias.forEach(cafeteria => {
        const enlace = document.createElement("a");
        enlace.href = `detalle_cafeteria.html?id=${cafeteria.id}`;
        enlace.classList.add("enlace-cafeteria");

        const tarjeta = document.createElement("div");
        tarjeta.classList.add("tarjeta-inicio");

        const etiqueta = document.createElement("span");
        etiqueta.textContent = cafeteria.tipo || "Cafetería";

        const nombre = document.createElement("h3");
        nombre.textContent = cafeteria.nombre;

        const descripcion = document.createElement("p");
        descripcion.textContent = cafeteria.descripcion || "Sin descripción disponible";

        tarjeta.append(etiqueta, nombre, descripcion);
        enlace.append(tarjeta);
        contenedor.append(enlace);
    });
}

// Elige una cafeteria aleatoria
function sorprender() {
    if (cafeteriasDisponibles.length === 0) {
        resultadoAleatorio.textContent = "No hay cafeterías disponibles.";
        return;
    }

    const indice = Math.floor(Math.random() * cafeteriasDisponibles.length);
    const cafeteria = cafeteriasDisponibles[indice];

    resultadoAleatorio.innerHTML = "";

    const enlace = document.createElement("a");
    enlace.href = `detalle_cafeteria.html?id=${cafeteria.id}`;
    enlace.textContent = cafeteria.nombre;
    enlace.classList.add("link");

    resultadoAleatorio.append("Te recomendamos visitar: ", enlace);
}

botonSorprendeme.addEventListener("click", sorprender);

cargarCafeterias();
