// Elementos del HTML
const selectorCafeteria = document.getElementById("cafeteriaSeleccionada");

// Notifica que cafeteria esta seleccionada
function notificarCafeteriaSeleccionada() {
    const idCafeteria = selectorCafeteria.value === "" ? null : Number(selectorCafeteria.value);

    document.dispatchEvent(new CustomEvent("cafeteriaSeleccionada", {
        detail: { id: idCafeteria }
    }));
}

// Obtiene las cafeterias del backend
async function cargarCafeterias() {
    try {
        const respuesta = await fetch("/cafeterias");

        if (!respuesta.ok) {
            throw new Error("No se pudieron cargar las cafeterías.");
        }

        const cafeterias = await respuesta.json();

        cafeterias.forEach(cafeteria => {
            const opcion = document.createElement("option");

            opcion.value = cafeteria.id;
            opcion.textContent = cafeteria.nombre;

            selectorCafeteria.append(opcion);
        });

    } catch (error) {
        console.error("Error al cargar las cafeterías:", error);
    }

    notificarCafeteriaSeleccionada();
}

// Notifica cuando cambia la seleccion
selectorCafeteria.addEventListener("change", notificarCafeteriaSeleccionada);

// Inicializacion
cargarCafeterias();