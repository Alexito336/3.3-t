class Empleado {
    constructor(nombre, puesto, salario, identificador) {
        this.nombre = nombre;
        this.puesto = puesto;
        this.salario = parseFloat(salario) || 0;
        this.identificador = identificador;
    }
}

class Tienda {
    constructor() {
        const datos = localStorage.getItem('db_empleados');
        this.empleados = datos ? JSON.parse(datos) : [];
    }

    agregar(emp) {
        this.empleados.push(emp);
        this.guardar();
    }

    eliminar(id) {
        this.empleados = this.empleados.filter(e => e.identificador !== id);
        this.guardar();
    }

    guardar() {
        localStorage.setItem('db_empleados', JSON.stringify(this.empleados));
    }
}