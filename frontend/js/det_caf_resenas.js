(function () {
    const parametros = new URLSearchParams(window.location.search);
    const idCafeteria = Number(parametros.get("id"));
    const contenedorResenas = document.querySelector('.contenedor-resenas');
    const btnAgregar = document.getElementById('btnAgregarResenaDetalle');
    const modalAgregar = document.getElementById('modalAgregarResenaDetalle');
    const formAgregar = document.getElementById('formAgregarResenaDetalle');
    const inputCafeteriaDetalle = document.getElementById('cafeteriaDetalle');

    if (!contenedorResenas) return;

    if (!Number.isInteger(idCafeteria) || idCafeteria <= 0) {
        contenedorResenas.textContent = "No se especificó una cafetería válida.";
        if (btnAgregar) btnAgregar.disabled = true;
        return;
    }

    async function refrescarResenasDetalle() {
        await cargarResenasDetalle(idCafeteria, contenedorResenas);
    }

    if (btnAgregar && modalAgregar && inputCafeteriaDetalle) {
        btnAgregar.addEventListener('click', () => {
            inputCafeteriaDetalle.value = String(idCafeteria);
            modalAgregar.showModal();
        });
    }

    if (formAgregar) {
        formAgregar.addEventListener('submit', async (event) => {
            event.preventDefault();
            const nombre = formAgregar['nombre-usuario'].value;
            const titulo = formAgregar.titulo.value;
            const descripcion = formAgregar.descripcion.value;
            const valoracion = Number(formAgregar.valoracion.value);
            const bodyData = {
                nombre,
                titulo,
                descripcion,
                id_cafeteria: idCafeteria,
                valoracion
            };
            try {
                await crearResenaDesdeDatos(bodyData);
                if (modalAgregar) modalAgregar.close();
                await refrescarResenasDetalle();
            } catch (error) {
                console.error("Error al agregar reseña desde detalle:", error);
            }
        });
    }

    refrescarResenasDetalle();
})();