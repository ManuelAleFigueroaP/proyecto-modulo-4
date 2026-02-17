// ============================================
// PASO 1: ORIENTACION A OBJETOS EN JAVASCRIPT
// Aqui creo las clases Tarea y GestorTareas
// ============================================

// Clase Tarea - representa una tarea individual
// Tiene propiedades: id, descripcion, estado por defecto y fecha de creacion
class Tarea {
    constructor(descripcion, fechaLimite = null) {
        // Uso Date.now() para crear un id unico
        this.id = Date.now();
        this.descripcion = descripcion;
        this.estado = "pendiente"; // puede ser "pendiente" o "completada"
        this.fechaCreacion = new Date().toLocaleDateString("es-CL");
        this.fechaLimite = fechaLimite; // fecha limite opcional
    }

    // Metodo para cambiar el estado de la tarea
    // Si esta pendiente la pone como completada y viceversa
    cambiarEstado() {
        if (this.estado === "pendiente") {
            this.estado = "completada";
        } else {
            this.estado = "pendiente";
        }
        // Retorno la tarea para poder encadenar si quiero
        return this;
    }

    // Metodo para obtener info de la tarea como texto
    // Uso template literals (Paso 2: ES6)
    obtenerInfo() {
        return `Tarea: ${this.descripcion} | Estado: ${this.estado} | Creada: ${this.fechaCreacion}`;
    }
}

// Clase GestorTareas - administra la lista de tareas
// Tiene un array de tareas y metodos para agregar, eliminar, etc.
class GestorTareas {
    constructor() {
        // Inicio con una lista vacia de tareas
        this.tareas = [];
    }

    // Metodo para agregar una tarea nueva
    // Recibe la descripcion y opcionalmente la fecha limite
    agregarTarea(descripcion, fechaLimite = null) {
        // Creo una nueva instancia de la clase Tarea
        const nuevaTarea = new Tarea(descripcion, fechaLimite);
        // La agrego al array con spread operator (Paso 2: ES6)
        this.tareas = [...this.tareas, nuevaTarea];
        return nuevaTarea;
    }

    // Metodo para eliminar una tarea por su id
    eliminarTarea(id) {
        // Uso filter para quedarme con las tareas que NO tienen ese id
        this.tareas = this.tareas.filter(tarea => tarea.id !== id);
    }

    // Metodo para cambiar el estado de una tarea
    cambiarEstadoTarea(id) {
        // Busco la tarea por su id
        const tarea = this.tareas.find(tarea => tarea.id === id);
        if (tarea) {
            tarea.cambiarEstado();
        }
        return tarea;
    }

    // Metodo para editar la descripcion de una tarea
    editarTarea(id, nuevaDescripcion) {
        const tarea = this.tareas.find(tarea => tarea.id === id);
        if (tarea) {
            tarea.descripcion = nuevaDescripcion;
        }
        return tarea;
    }

    // Metodo para obtener tareas filtradas por estado
    // Uso destructuring (Paso 2: ES6)
    obtenerTareasFiltradas(filtro = "todas") {
        if (filtro === "todas") {
            return [...this.tareas]; // spread operator para devolver una copia
        }
        // Filtro las tareas segun el estado
        return this.tareas.filter(tarea => tarea.estado === filtro);
    }

    // Metodo para buscar tareas que contengan un texto
    // Se usa con el evento keyup (Paso 3)
    buscarTareas(texto) {
        const textoMinuscula = texto.toLowerCase();
        return this.tareas.filter(tarea =>
            tarea.descripcion.toLowerCase().includes(textoMinuscula)
        );
    }
}

// ============================================
// Ejemplos de instanciacion (como pide el paso 1)
// ============================================

// Creo una instancia del gestor de tareas
// Esta variable la voy a usar en app.js
const gestorTareas = new GestorTareas();

// Ejemplo: creo algunas tareas de prueba para mostrar que funciona
console.log("=== Ejemplos de POO ===");

// Creo una tarea sola para mostrar la clase
const tareaEjemplo = new Tarea("Esta es una tarea de ejemplo");
console.log(tareaEjemplo.obtenerInfo());

// Cambio el estado
tareaEjemplo.cambiarEstado();
console.log("Despues de cambiar estado:", tareaEjemplo.obtenerInfo());

// Uso el gestor para agregar tareas
gestorTareas.agregarTarea("Estudiar JavaScript");
gestorTareas.agregarTarea("Hacer el proyecto del modulo 4");
console.log("Tareas en el gestor:", gestorTareas.tareas.length);

// Muestro las tareas con destructuring (Paso 2: ES6)
const [primeraTarea, segundaTarea] = gestorTareas.tareas;
console.log(`Primera tarea: ${primeraTarea.descripcion}`);
console.log(`Segunda tarea: ${segundaTarea.descripcion}`);

// Uso rest operator para mostrar las demas (Paso 2: ES6)
const [primera, ...resto] = gestorTareas.tareas;
console.log("Primera:", primera.descripcion);
console.log("Resto:", resto.length, "tareas");

console.log("=== Fin ejemplos POO ===");
