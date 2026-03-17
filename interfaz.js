const miTienda = new Tienda();
const divLista = document.getElementById('lista');

function actualizarVista(lista) {
    divLista.innerHTML = '';
    if (lista.length === 0) {
        divLista.innerHTML = '<p class="empty-msg">No hay registros para mostrar.</p>';
        return;
    }

    let tabla = `<table><tr><th>ID</th><th>Nombre</th><th>Puesto</th><th>Salario</th><th>Acción</th></tr>`;
    lista.forEach(e => {
        tabla += `<tr>
            <td>${e.identificador}</td>
            <td>${e.nombre}</td>
            <td>${e.puesto}</td>
            <td>$${e.salario.toLocaleString()}</td>
            <td><button class="btn-delete" onclick="borrar('${e.identificador}')">Eliminar</button></td>
        </tr>`;
    });
    divLista.innerHTML = tabla + '</table>';
}

document.getElementById('btnAgregar').addEventListener('click', () => {
    const inputs = ['nombre', 'puesto', 'salario', 'idEmp'].map(id => document.getElementById(id));
    if (inputs.every(i => i.value)) {
        const nuevo = new Empleado(inputs[0].value, inputs[1].value, inputs[2].value, inputs[3].value);
        miTienda.agregar(nuevo);
        actualizarVista(miTienda.empleados);
        inputs.forEach(i => i.value = ''); // Limpiar
    } else {
        alert("Completa todos los campos");
    }
});

document.getElementById('btnMostrar').addEventListener('click', () => actualizarVista(miTienda.empleados));

document.getElementById('btnFiltrar').addEventListener('click', () => {
    const filtro = document.getElementById('txtFiltro').value.toLowerCase();
    const resultados = miTienda.empleados.filter(e => e.puesto.toLowerCase().includes(filtro));
    actualizarVista(resultados);
});

document.getElementById('btnOrdenar').addEventListener('click', () => {
    const ordenados = [...miTienda.empleados].sort((a, b) => b.salario - a.salario);
    actualizarVista(ordenados);
});

window.borrar = (id) => {
    miTienda.eliminar(id);
    actualizarVista(miTienda.empleados);
};

// Carga inicial
actualizarVista(miTienda.empleados);