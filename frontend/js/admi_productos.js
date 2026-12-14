// Elementos del HTML
const listaProductos = document.getElementById("lista-productos");
const modalProducto = document.getElementById("modalProducto");
const formularioProducto = document.getElementById("formularioProducto");
const btnAgregarProducto = document.getElementById("btnAgregarProducto");
const btnCancelarProducto = document.getElementById("btnCancelarProducto");

// Almacena el ID de la  cafeteria seleccionada
let idCafeteriaSeleccionada = null;

// Almacena los productos obtenidos del backend
let productos =  [];

// Obtiene todos los productos del backend
async function cargarProductos() {
    try {
        const respuesta = await fetch("/productos");

        if (!respuesta.ok) {
            throw new Error("No se pudieron cargar los productos");
        }

        const datos = await respuesta.json();
        productos = datos.resultado;

        mostrarProductos();

    } catch (error) {
        console.error("Error al cargar los productos:", error);
        listaProductos.textContent = "No se pudieron cargar los productos.";
    }
}

// Muestra los productos de la cafeteria seleccionada
function mostrarProductos() {
    const idCafeteria = idCafeteriaSeleccionada;
    listaProductos.innerHTML = "";

    if (idCafeteria === null)  {
        listaProductos.textContent = "Seleccioná una cafeteria para ver sus productos.";
        return;
    }

    const productosFiltrados = productos.filter(producto => producto.id_cafeteria === Number(idCafeteria));

    if (productosFiltrados.length === 0) {
        listaProductos.textContent = "Esta cafetería no tiene productos.";
        return;
    }

    // Creacion de tarjeta para cada producto
    productosFiltrados.forEach(producto => {
        const tarjeta = document.createElement("article");
        tarjeta.classList.add("tarjeta-producto");

        const nombre = document.createElement("h4");
        nombre.textContent = producto.nombre;

        const descripcion = document.createElement("p");
        descripcion.classList.add("producto-info");
        descripcion.textContent = producto.descripcion || "Sin  descripción";

        const precio = document.createElement("p");
        precio.textContent = `Precio: ${Number(producto.precio).toLocaleString("es-AR", {style: "currency", currency: "ARS"})}`;

        const categoria = document.createElement("p");
        categoria.textContent = `Categoria: ${producto.categoria}`;

        const restricciones = document.createElement("p");
        restricciones.textContent = `Restricciones alimentarias: ${producto.restricciones_alimentarias}`;

        const btnModificar = document.createElement("button");
        btnModificar.type = "button";
        btnModificar.textContent = "Modificar";

        const btnEliminar = document.createElement("button");
        btnEliminar.type = "button";
        btnEliminar.textContent = "Eliminar";

        btnModificar.addEventListener("click", () => {
            abrirModalModificar(producto);
        });

        btnEliminar.addEventListener("click", () => {
            eliminarProducto(producto.id);
        });

        tarjeta.append(nombre, descripcion, precio, categoria, restricciones, btnModificar, btnEliminar);
        listaProductos.append(tarjeta);
    });
}

// Cargar las opciones de los selectores
function cargarOpcionesProductos() {
    const categorias = [
        { valor: "bebida", texto: "Bebida" },
        { valor: "postre", texto: "Postre" },
        { valor: "acompanamiento", texto: "Acompañamiento" }
    ];

    const restricciones = [
        { valor: "vegetariano", texto: "Vegetariano" },
        { valor: "vegano", texto: "Vegano" },
        { valor: "apto_celiacos", texto: "Apto para celíacos" },
        { valor: "ninguna", texto: "Ninguna"}
    ];

    const selectorCategoria = document.getElementById("categoriaProducto");
    const selectorRestricciones = document.getElementById("restriccionesProducto");

    categorias.forEach(categoria => {
        const opcion = document.createElement("option");
        opcion.value = categoria.valor;
        opcion.textContent = categoria.texto;
        selectorCategoria.append(opcion);
    });

    restricciones.forEach(restriccion => {
        const opcion = document.createElement("option");
        opcion.value = restriccion.valor;
        opcion.textContent = restriccion.texto;
        selectorRestricciones.append(opcion);
    });
}

// Abre el formulario para  agregar un producto
btnAgregarProducto.addEventListener("click", () => {
    formularioProducto.reset();

    document.getElementById("idProducto").value = "";
    modalProducto.showModal();
});

// Abrir el formulario para modificar un producto
function abrirModalModificar(producto) {
    document.getElementById("idProducto").value = producto.id;
    document.getElementById("nombreProducto").value = producto.nombre;
    document.getElementById("descripcionProducto").value = producto.descripcion || "";
    document.getElementById("precioProducto").value = producto.precio;
    document.getElementById("categoriaProducto").value = producto.categoria;
    document.getElementById("restriccionesProducto").value = producto.restricciones_alimentarias;

    document.getElementById("tituloModalProducto").textContent = "Modificar producto";
    modalProducto.showModal();
}

// Cerrar el formulario sin guardar
btnCancelarProducto.addEventListener("click", () => {
    modalProducto.close();
});

// Guardar un producto nuevo
formularioProducto.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const idCafeteria = idCafeteriaSeleccionada;
    if (idCafeteria === null) {
        alert("Primero tenés que seleccionar una cafetería.");
        return;
    }

    const idProducto = document.getElementById("idProducto").value;
    const producto = {
        nombre: document.getElementById("nombreProducto").value,
        descripcion: document.getElementById("descripcionProducto").value,
        precio: Number(document.getElementById("precioProducto").value),
        categoria: document.getElementById("categoriaProducto").value,
        id_cafeteria: Number(idCafeteria),
        restricciones_alimentarias: document.getElementById("restriccionesProducto").value
    };

    let metodo;
    let url;
    if (idProducto === "") {
        metodo  = "POST";
        url = "/productos";
    } else {
        metodo = "PUT";
        url = `/productos/${idProducto}`;
    }

    try {
        const respuesta = await fetch(url, {method: metodo, headers: {"Content-Type": "application/json"}, body: JSON.stringify(producto)});
        const datos = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(datos.error || "No se pudo guardar el producto.");
        }

        if (idProducto === "") {
            productos.push(datos.resultado);
        } else {
            const indice = productos.findIndex(p => p.id === Number(idProducto));
            productos[indice] = datos.resultado;
        }

        mostrarProductos();
        formularioProducto.reset();
        modalProducto.close();
        document.getElementById("tituloModalProducto").textContent = "Agregar producto";

        let mensaje;
        if (idProducto === "") {
            mensaje = "Producto agregado correctamente."
        } else {
            mensaje = "Producto modificado correctamente."
        }

        alert(mensaje);

    } catch (error) {
        console.error("Error al guardar el producto:", error);
        alert(error.message);
    }
});

// Eliminar un producto
async function eliminarProducto(id) {
    const confirmar =  confirm("¿Estas seguro de que querés eliminar este producto?");
    if (!confirmar) {
        return;
    }

    try {
        const respuesta = await fetch(`/productos/${id}`, {method: "DELETE"});
        const datos = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(datos.error || "No se pudo elimiar el producto.");
        }

        productos = productos.filter(producto => producto.id !== id);
        mostrarProductos();
        alert("Producto aliminado correctamente.");

    } catch (error) {
        console.error("Error al eliminar el producto:", error);
        alert(error.message);
    }
}

// Actualizamos el listado cuando se cambia de cafeteria
document.addEventListener("cafeteriaSeleccionada", (evento) => {
    idCafeteriaSeleccionada = evento.detail.id;
    mostrarProductos();
});

// Inicializacion
cargarProductos();
cargarOpcionesProductos();
