const contenedor = document.getElementById("contenedor-cafeterias");
let cafeteriaEditando = null;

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


// CREAR O MODIFICAR UNA CAFETERIA
async function crearCafeteria(event) {
    event.preventDefault();

    const cafeteria = {
        nombre: document.getElementById("nombre").value,
        descripcion: document.getElementById("descripcion").value,
        telefono: document.getElementById("telefono").value,
        tipo: document.getElementById("tipo").value,
        ubicacion: document.getElementById("ubicacion").value,
        horario_apertura: document.getElementById("horario_apertura").value,
        horario_cierre: document.getElementById("horario_cierre").value
    };

    let metodo;
    let url;

    if (cafeteriaEditando === null) {
        metodo = "POST";
        url = "/cafeterias";
    } 
    else {
        metodo = "PUT";
        url = `/cafeterias/${cafeteriaEditando}`;
    }

    try {
        const respuesta = await fetch(url, {
            method: metodo,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(cafeteria)
        });

        if (!respuesta.ok) {
            throw new Error("No se pudo guardar la cafetería");
        }

        cafeteriaEditando = null;

        document.getElementById("formulario-cafeteria").reset();
        document.getElementById("boton-guardar").textContent = "Crear cafetería";
        document.getElementById("boton-cancelar").style.display = "none";

        cargarCafeterias();

    } catch (error) {
        console.error("Error:", error);
    }
}


// EDITAR UNA CAFETERIA
function editarCafeteria(cafeteria) {
    cafeteriaEditando = cafeteria.id;

    document.getElementById("nombre").value = cafeteria.nombre;
    document.getElementById("descripcion").value = cafeteria.descripcion || "";
    document.getElementById("telefono").value = cafeteria.telefono || "";
    document.getElementById("tipo").value = cafeteria.tipo;
    document.getElementById("ubicacion").value = cafeteria.ubicacion || "";
    document.getElementById("horario_apertura").value = cafeteria.horario_apertura || "";
    document.getElementById("horario_cierre").value = cafeteria.horario_cierre || "";

    document.getElementById("boton-guardar").textContent = "Guardar cambios";
    document.getElementById("boton-cancelar").style.display = "inline-block";

    document.getElementById("formulario-cafeteria").scrollIntoView({
        behavior: "smooth"
    });
}

// CANCELAR MODIFICACION
function cancelarEdicion() {
    cafeteriaEditando = null;

    document.getElementById("formulario-cafeteria").reset();

    document.getElementById("boton-guardar").textContent = "Crear cafetería";
    document.getElementById("boton-cancelar").style.display = "none";
}

// ELIMINAR UNA CAFETERIA
async function eliminarCafeteria(id) {
    const confirmar = confirm("¿Estás seguro de que querés eliminar esta cafetería?");

    if (!confirmar) {
        return;
    }

    try {
        const respuesta = await fetch(`/cafeterias/${id}`, {
            method: "DELETE"
        });

        if (!respuesta.ok) {
            throw new Error("No se pudo eliminar la cafetería");
        }

        cargarCafeterias();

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

        const botonModificar = document.createElement("button");
        botonModificar.textContent = "Modificar";

        botonModificar.addEventListener("click", (event) => {
            event.preventDefault();
            event.stopPropagation();

            editarCafeteria(cafeteria);
        });

        const botonEliminar = document.createElement("button");
        botonEliminar.textContent = "Eliminar";

        botonEliminar.addEventListener("click", (event) => {
            event.preventDefault();
            event.stopPropagation();

            eliminarCafeteria(cafeteria.id);
        });

        tarjeta.append(nombre, descripcion, ubicacion, tipo, horario, botonModificar, botonEliminar);
        enlace.appendChild(tarjeta);
        contenedor.appendChild(enlace);
    });
}

cargarCafeterias();

document.getElementById("formulario-cafeteria")
    .addEventListener("submit", crearCafeteria);

document.getElementById("boton-cancelar")
    .addEventListener("click", cancelarEdicion);