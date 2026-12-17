const tablaAdmin = document.getElementById("tabla-resenas");

// Muestra un loader mientras se carga la información
const mostrarLoader = () => {
    const loader = document.getElementById("loader");
    if (!loader) return;
    loader.showModal();
}

// Oculta el loader cuando se termina de cargar la información
const ocultarLoader = () => {
    const loader = document.getElementById("loader");
    if (!loader) return;
    loader.close();
}

async function obtenerResenas() {
    const data = await fetch('/resenas');
    if (!data.ok) {
        throw new Error("No se pudieron obtener las reseñas");
    }
    const resultado = await data.json();
    return resultado.resultado || [];
}

async function crearResenaDesdeDatos(bodyData) {
    mostrarLoader();
    try {
        const data = await fetch("/resenas/", {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(bodyData)
        });
        const resultado = await data.json();
        if (!data.ok) {
            throw new Error(resultado.error || "No se pudo agregar la reseña");
        }
        return resultado;
    } finally {
        ocultarLoader();
    }
}

function agregarResenaATablaContenedor(contenedor, resena, opciones = {}) {
    const modo = opciones.modo || "admin";
    const id = resena.id;
    const nombre = resena.nombre_usuario;
    const titulo = resena.titulo;
    const descripcion = resena.descripcion;
    const id_cafeteria = resena.id_cafeteria;
    const valoracion = resena.valoracion;
    const fecha = resena.fecha;

    let div = document.createElement("div");
    div.id = String(id);
    div.className = "resena";

    let html = `
        <h3>${titulo}</h3>
        <p><strong>Nombre:</strong> ${nombre}</p>
        <p><strong>Descripción:</strong> ${descripcion}</p>
    `;
    if (modo === "admin") {
        html += `<p><strong>ID Cafetería:</strong> ${id_cafeteria}</p>`;
    }
    html += `
        <p><strong>Valoración:</strong> ${valoracion}</p>
        <p><strong>Fecha:</strong> ${fecha}</p>
    `;

    if (modo === "admin") {
        html += `
            <button class="modificar-resena"> Modificar </button>
            <button class="eliminar-resena"> Eliminar </button>
        `;
    }

    div.innerHTML = html;

    if (modo === "admin") {
        const btnModificar = div.querySelector(".modificar-resena");
        if (btnModificar) {
            btnModificar.addEventListener("click", () => {
                abrirModalDeModificarResenas({ id, nombre, titulo, descripcion, id_cafeteria, valoracion });
            });
        }
        const btnEliminar = div.querySelector(".eliminar-resena");
        if (btnEliminar) {
            btnEliminar.addEventListener("click", () => {
                eliminarResenaDesdeBotonTablaResenas(id);
            });
        }
    }

    contenedor.appendChild(div);
}

// Compatibilidad: función usada por admin (si queda alguna referencia)
function agregarResenaATabla(id, nombre, titulo, descripcion, id_cafeteria, valoracion, fecha) {
    if (!tablaAdmin) return;
    agregarResenaATablaContenedor(tablaAdmin, {
        id,
        nombre_usuario: nombre,
        titulo,
        descripcion,
        id_cafeteria,
        valoracion,
        fecha
    }, { modo: "admin" });
}

async function cargarResenasAdmin() {
    if (!tablaAdmin) return;
    try {
        const resenas = await obtenerResenas();
        if (tablaAdmin.style) {
            tablaAdmin.style.gridTemplateRows = `repeat(${resenas.length}, 1fr)`;
        }
        tablaAdmin.innerHTML = "";
        resenas.forEach(resena => {
            agregarResenaATablaContenedor(tablaAdmin, resena, { modo: "admin" });
        });
    } catch (error) {
        console.error("Error al cargar reseñas:", error);
    }
}

async function cargarResenasDetalle(idCafeteria, contenedorEl) {
    if (!contenedorEl) return;
    try {
        const resenas = await obtenerResenas();
        const filtradas = resenas.filter(r => Number(r.id_cafeteria) === Number(idCafeteria));
        contenedorEl.innerHTML = "";
        if (filtradas.length === 0) {
            contenedorEl.textContent = "No hay reseñas para esta cafetería.";
            return;
        }
        filtradas.forEach(resena => {
            agregarResenaATablaContenedor(contenedorEl, resena, { modo: "detalle" });
        });
    } catch (error) {
        console.error("Error al cargar reseñas de la cafetería:", error);
        contenedorEl.textContent = "No se pudieron cargar las reseñas. Intentá nuevamente más tarde.";
    }
}

// Agrega una reseña al backend y devuelve el resultado de la operación
const agregarResenaDesdeFormulario = async (event, opciones = {}) => {
    event.preventDefault();
    const nombre = event.target["nombre-usuario"].value;
    const titulo = event.target.titulo.value;
    const descripcion = event.target.descripcion.value;
    const id_cafeteria = Number(event.target.cafeteria.value);
    const valoracion = Number(event.target.valoracion.value);
    const bodyData = {
        nombre,
        titulo,
        descripcion,
        id_cafeteria,
        valoracion
    };
    try {
        await crearResenaDesdeDatos(bodyData);
        if (opciones.modalId) {
            const modal = document.getElementById(opciones.modalId);
            if (modal) modal.close();
        }
        if (typeof opciones.onSuccess === "function") {
            await opciones.onSuccess();
        }
    } catch (error) {
        console.error("Error al agregar reseña: ", error);
    }
}

const formCargaResenas = document.getElementById("formDeCargaResenas");
if (formCargaResenas) {
    formCargaResenas.addEventListener("submit", (event) => {
        agregarResenaDesdeFormulario(event, {
            modalId: "modalDeCargaResenas",
            onSuccess: cargarResenasAdmin
        });
    });
}

const modificarResenaDesdeFormulario = async (event) => {
    event.preventDefault();
    const form = event.target;
    const id = Number(form.elements["resena-id"].value);
    const nombre = form.elements["nombre-usuario"].value;
    const titulo = form.elements.titulo.value;
    const descripcion = form.elements.descripcion.value;
    const id_cafeteria = Number(form.elements.cafeteria.value);
    const valoracion = Number(form.elements.valoracion.value);
    mostrarLoader();
    const bodyData = {
        nombre,
        titulo,
        descripcion,
        id_cafeteria,
        valoracion
    };
    try {
        const response = await fetch(`/resenas/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(bodyData)
        });
        const resultado = await response.json();
        if (!response.ok) {
            throw new Error(resultado.error || "No se pudo modificar la reseña");
        }
        const modal = document.getElementById("modalDeModificarResenas");
        if (modal) modal.close();
        await cargarResenasAdmin();
    } catch (error) {
        console.error("Error al modificar reseña:", error);
    } finally {
        ocultarLoader();
    }
}

const formModificarResena = document.getElementById("formDeModificarResena");
if (formModificarResena) {
    formModificarResena.addEventListener("submit", modificarResenaDesdeFormulario);
}

// Abre el modal de carga de resenas
function abrirModalDeCargaResenas(){
    const dialog = document.getElementById("modalDeCargaResenas");
    if (dialog) dialog.showModal();
}

// Abre el modal de filtrado de resenas
function abrirModalDeFiltrarResenas(){
    console.log("Abrir modal de filtrado de reseñas");
}

// Abre el modal de modificacion de resenas
function abrirModalDeModificarResenas(resena){
    const form = document.getElementById("formDeModificarResena");
    if (!form) return;
    form.elements["resena-id"].value = resena.id;
    form.elements["nombre-usuario"].value = resena.nombre;
    form.elements.titulo.value = resena.titulo;
    form.elements.descripcion.value = resena.descripcion;
    form.elements.cafeteria.value = resena.id_cafeteria;
    form.elements.valoracion.value = resena.valoracion;
    const modal = document.getElementById("modalDeModificarResenas");
    if (modal) modal.showModal();
}

// Elimina una reseña por id y devuelve el resultado de la operación
async function eliminarResena(id){
    const data = await fetch('/resenas/eliminar', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ id: id })
    });
    const resultado = await data.json();
    return resultado;
}

// Elimina una reseña por id y recarga la tabla de reseñas
async function eliminarResenaDesdeBotonTablaResenas(id){
    await eliminarResena(id);
    await cargarResenasAdmin();
}

if (tablaAdmin) {
    cargarResenasAdmin();
}
