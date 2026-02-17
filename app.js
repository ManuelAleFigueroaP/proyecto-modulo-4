// ============================================
// ARCHIVO PRINCIPAL DE LA APLICACION
// Aqui manejo los eventos, el DOM, la asincronia
// y el consumo de APIs
// ============================================

// ============================================
// PASO 3: EVENTOS Y MANIPULACION DEL DOM
// Capturo los elementos del HTML
// ============================================

// Uso const porque estos elementos no van a cambiar (Paso 2: ES6)
const formulario = document.getElementById("formulario-tarea");
const inputDescripcion = document.getElementById("input-descripcion");
const inputFecha = document.getElementById("input-fecha");
const listaTareas = document.getElementById("lista-tareas");
const notificacion = document.getElementById("notificacion");
const mensajeApi = document.getElementById("mensaje-api");

// Variable para saber que filtro esta activo
let filtroActual = "todas";

// Variable para los intervalos de los contadores (Paso 4)
let intervalosContadores = {};

// ============================================
// PASO 3: EVENTO SUBMIT DEL FORMULARIO
// Cuando el usuario envia el formulario
// ============================================

formulario.addEventListener("submit", (evento) => {
    // Prevengo que la pagina se recargue
    evento.preventDefault();

    // Obtengo el valor del input
    const descripcion = inputDescripcion.value.trim();
    const fechaLimite = inputFecha.value || null;

    // Verifico que no este vacio
    if (descripcion === "") {
        alert("Por favor escribe una descripcion para la tarea");
        return;
    }

    // ============================================
    // PASO 4: JAVASCRIPT ASINCRONO
    // Simulo un retardo al agregar la tarea
    // ============================================

    // Cambio el texto del boton para que se vea que esta "cargando"
    const btnAgregar = document.getElementById("btn-agregar");
    btnAgregar.textContent = "Agregando...";
    btnAgregar.disabled = true;

    // Uso setTimeout para simular un retardo (como si fuera una peticion)
    setTimeout(() => {
        // Agrego la tarea usando el gestor (que viene de clases.js)
        const nuevaTarea = gestorTareas.agregarTarea(descripcion, fechaLimite);

        // Muestro las tareas en el DOM
        mostrarTareas();

        // Limpio el formulario
        inputDescripcion.value = "";
        inputFecha.value = "";

        // Vuelvo a poner el boton normal
        btnAgregar.textContent = "Agregar Tarea";
        btnAgregar.disabled = false;

        // Muestro la notificacion despues de 2 segundos (Paso 4)
        mostrarNotificacion();

        console.log(`Tarea agregada: ${nuevaTarea.descripcion}`);
    }, 1000); // Espero 1 segundo para simular el retardo
});

// ============================================
// PASO 4: FUNCION PARA MOSTRAR NOTIFICACION
// Aparece despues de 2 segundos
// ============================================

const mostrarNotificacion = () => {
    // Primero la oculto por si ya estaba visible
    notificacion.classList.add("oculto");

    // Despues de 2 segundos la muestro
    setTimeout(() => {
        notificacion.classList.remove("oculto");

        // Y despues de 3 segundos mas la oculto automaticamente
        setTimeout(() => {
            notificacion.classList.add("oculto");
        }, 3000);
    }, 2000);
};

// ============================================
// PASO 3: FUNCION PARA MOSTRAR TAREAS EN EL DOM
// Modifico el DOM dinamicamente
// ============================================

const mostrarTareas = () => {
    // Limpio la lista antes de mostrar
    listaTareas.innerHTML = "";

    // Limpio los intervalos anteriores de los contadores
    // Para que no se acumulen
    Object.keys(intervalosContadores).forEach(key => {
        clearInterval(intervalosContadores[key]);
    });
    intervalosContadores = {};

    // Obtengo las tareas filtradas
    const tareasFiltradas = gestorTareas.obtenerTareasFiltradas(filtroActual);

    // Si no hay tareas muestro un mensaje
    if (tareasFiltradas.length === 0) {
        listaTareas.innerHTML = "<p style='text-align: center; color: #999;'>No hay tareas para mostrar 😊</p>";
        return;
    }

    // Recorro las tareas y creo el HTML para cada una
    tareasFiltradas.forEach((tarea) => {
        // Uso destructuring para sacar las propiedades (Paso 2: ES6)
        const { id, descripcion, estado, fechaCreacion, fechaLimite } = tarea;

        // Creo un div para la tarea
        const divTarea = document.createElement("div");
        divTarea.classList.add("tarea");

        // Si esta completada le agrego la clase
        if (estado === "completada") {
            divTarea.classList.add("tarea-completada");
        }

        // Creo el HTML de la tarea usando template literals (Paso 2: ES6)
        divTarea.innerHTML = `
            <div class="tarea-info">
                <div class="tarea-descripcion">${descripcion}</div>
                <div class="tarea-fecha">Creada: ${fechaCreacion} | Estado: ${estado}</div>
                ${fechaLimite ? `<div class="tarea-contador" id="contador-${id}">Calculando tiempo...</div>` : ""}
            </div>
            <div class="tarea-botones">
                <button class="btn-completar" data-id="${id}">
                    ${estado === "pendiente" ? "✅ Completar" : "↩️ Pendiente"}
                </button>
                <button class="btn-editar" data-id="${id}">✏️ Editar</button>
                <button class="btn-eliminar" data-id="${id}">🗑️ Eliminar</button>
            </div>
        `;

        // ============================================
        // PASO 3: EVENTO MOUSEOVER
        // Cuando paso el mouse por encima de una tarea
        // ============================================
        divTarea.addEventListener("mouseover", () => {
            divTarea.style.transform = "scale(1.01)";
            divTarea.style.transition = "transform 0.2s";
        });

        divTarea.addEventListener("mouseout", () => {
            divTarea.style.transform = "scale(1)";
        });

        // Agrego la tarea al contenedor
        listaTareas.appendChild(divTarea);

        // ============================================
        // PASO 4: CONTADOR REGRESIVO
        // Si la tarea tiene fecha limite creo un contador
        // ============================================
        if (fechaLimite && estado === "pendiente") {
            iniciarContadorRegresivo(id, fechaLimite);
        }
    });

    // Despues de crear las tareas, agrego los eventos a los botones
    agregarEventosBotones();
};

// ============================================
// PASO 4: CONTADOR REGRESIVO CON setInterval
// Cuenta el tiempo que falta para la fecha limite
// ============================================

const iniciarContadorRegresivo = (id, fechaLimite) => {
    const elementoContador = document.getElementById(`contador-${id}`);

    if (!elementoContador) return;

    // Creo un intervalo que se ejecuta cada segundo
    const intervalo = setInterval(() => {
        const ahora = new Date();
        const limite = new Date(fechaLimite + "T23:59:59");
        const diferencia = limite - ahora;

        if (diferencia <= 0) {
            // Si ya paso la fecha limite
            elementoContador.textContent = "⚠️ ¡Fecha límite vencida!";
            elementoContador.style.color = "red";
            clearInterval(intervalo);
        } else {
            // Calculo los dias, horas, minutos y segundos que faltan
            const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
            const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
            const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

            // Muestro el tiempo que falta con template literals
            elementoContador.textContent = `⏰ Faltan: ${dias}d ${horas}h ${minutos}m ${segundos}s`;
        }
    }, 1000);

    // Guardo el intervalo para poder limpiarlo despues
    intervalosContadores[id] = intervalo;
};

// ============================================
// PASO 3: EVENTOS DE CLICK EN LOS BOTONES
// Completar, editar y eliminar tareas
// ============================================

const agregarEventosBotones = () => {
    // Botones de completar
    const botonesCompletar = document.querySelectorAll(".btn-completar");
    botonesCompletar.forEach((boton) => {
        boton.addEventListener("click", (evento) => {
            // Obtengo el id del data attribute
            const id = Number(evento.target.dataset.id);
            gestorTareas.cambiarEstadoTarea(id);
            mostrarTareas(); // vuelvo a mostrar las tareas
            console.log(`Estado cambiado para tarea id: ${id}`);
        });
    });

    // Botones de eliminar
    const botonesEliminar = document.querySelectorAll(".btn-eliminar");
    botonesEliminar.forEach((boton) => {
        boton.addEventListener("click", (evento) => {
            const id = Number(evento.target.dataset.id);
            // Pregunto antes de eliminar
            if (confirm("¿Estás seguro de que quieres eliminar esta tarea?")) {
                gestorTareas.eliminarTarea(id);
                mostrarTareas();
                console.log(`Tarea eliminada: ${id}`);
            }
        });
    });

    // Botones de editar
    const botonesEditar = document.querySelectorAll(".btn-editar");
    botonesEditar.forEach((boton) => {
        boton.addEventListener("click", (evento) => {
            const id = Number(evento.target.dataset.id);

            // Busco la tarea para obtener su descripcion actual
            const tarea = gestorTareas.tareas.find(t => t.id === id);

            if (tarea) {
                // Busco el div de la descripcion de esta tarea
                const divTarea = evento.target.closest(".tarea");
                const divDescripcion = divTarea.querySelector(".tarea-descripcion");

                // Reemplazo el texto por un input para editar
                const inputEditar = document.createElement("input");
                inputEditar.type = "text";
                inputEditar.value = tarea.descripcion;
                inputEditar.classList.add("input-edicion");

                // Reemplazo el contenido
                divDescripcion.innerHTML = "";
                divDescripcion.appendChild(inputEditar);
                inputEditar.focus();

                // ============================================
                // PASO 3: EVENTO KEYUP
                // Cuando el usuario presiona Enter guarda los cambios
                // ============================================
                inputEditar.addEventListener("keyup", (e) => {
                    if (e.key === "Enter") {
                        const nuevaDescripcion = inputEditar.value.trim();
                        if (nuevaDescripcion !== "") {
                            gestorTareas.editarTarea(id, nuevaDescripcion);
                            mostrarTareas();
                            console.log(`Tarea editada: ${id} -> ${nuevaDescripcion}`);
                        }
                    }
                    // Si presiona Escape cancelo la edicion
                    if (e.key === "Escape") {
                        mostrarTareas();
                    }
                });
            }
        });
    });
};

// ============================================
// PASO 3: EVENTOS DE FILTROS
// Click en los botones de filtro
// ============================================

const botonesFiltro = document.querySelectorAll(".btn-filtro");
botonesFiltro.forEach((boton) => {
    boton.addEventListener("click", (evento) => {
        // Quito la clase activo de todos los botones
        botonesFiltro.forEach(b => b.classList.remove("activo"));

        // Agrego la clase activo al boton que se hizo click
        evento.target.classList.add("activo");

        // Cambio el filtro actual
        filtroActual = evento.target.dataset.filtro;

        // Muestro las tareas con el nuevo filtro
        mostrarTareas();
    });
});

// ============================================
// PASO 3: EVENTO KEYUP EN EL INPUT
// Para buscar tareas mientras se escribe
// ============================================

inputDescripcion.addEventListener("keyup", (evento) => {
    const texto = evento.target.value.trim();

    // Si hay texto busco tareas que coincidan
    // Esto es un "extra" para mostrar el uso de keyup
    if (texto.length > 2) {
        const tareasEncontradas = gestorTareas.buscarTareas(texto);
        console.log(`Buscando: "${texto}" - Encontradas: ${tareasEncontradas.length}`);
    }
});

// ============================================
// PASO 3: EVENTO MOUSEOVER EN EL INPUT
// Cambio el placeholder cuando paso el mouse
// ============================================

inputDescripcion.addEventListener("mouseover", () => {
    inputDescripcion.placeholder = "¡Escribe aquí tu nueva tarea! ✍️";
});

inputDescripcion.addEventListener("mouseout", () => {
    inputDescripcion.placeholder = "Escribe una tarea...";
});

// ============================================
// PASO 5: CONSUMO DE APIS CON JAVASCRIPT
// Uso fetch() y localStorage
// ============================================

// Funcion para mostrar mensajes de la API
const mostrarMensajeApi = (mensaje, tipo) => {
    mensajeApi.textContent = mensaje;
    mensajeApi.className = "mensaje-api"; // reseteo las clases

    if (tipo === "exito") {
        mensajeApi.classList.add("mensaje-exito");
    } else {
        mensajeApi.classList.add("mensaje-error");
    }

    mensajeApi.classList.remove("oculto");

    // Oculto el mensaje despues de 4 segundos
    setTimeout(() => {
        mensajeApi.classList.add("oculto");
    }, 4000);
};

// ============================================
// PASO 5: GUARDAR EN localStorage
// ============================================

const guardarEnLocalStorage = () => {
    try {
        // Convierto las tareas a JSON y las guardo
        const tareasJSON = JSON.stringify(gestorTareas.tareas);
        localStorage.setItem("taskflow_tareas", tareasJSON);
        mostrarMensajeApi("✅ Tareas guardadas en localStorage correctamente", "exito");
        console.log("Tareas guardadas en localStorage");
    } catch (error) {
        // Manejo de errores con try/catch (Paso 5)
        mostrarMensajeApi(`❌ Error al guardar: ${error.message}`, "error");
        console.error("Error al guardar en localStorage:", error);
    }
};

// ============================================
// PASO 5: CARGAR DESDE localStorage
// ============================================

const cargarDesdeLocalStorage = () => {
    try {
        const tareasJSON = localStorage.getItem("taskflow_tareas");

        if (tareasJSON) {
            // Parseo el JSON y lo convierto de nuevo a objetos
            const tareasGuardadas = JSON.parse(tareasJSON);

            // Limpio las tareas actuales y cargo las guardadas
            gestorTareas.tareas = tareasGuardadas;
            mostrarTareas();
            mostrarMensajeApi(`✅ Se cargaron ${tareasGuardadas.length} tareas desde localStorage`, "exito");
            console.log("Tareas cargadas desde localStorage:", tareasGuardadas.length);
        } else {
            mostrarMensajeApi("ℹ️ No hay tareas guardadas en localStorage", "error");
        }
    } catch (error) {
        mostrarMensajeApi(`❌ Error al cargar: ${error.message}`, "error");
        console.error("Error al cargar desde localStorage:", error);
    }
};

// ============================================
// PASO 5: GUARDAR EN API (JSONPlaceholder)
// Uso fetch() con POST
// ============================================

// Uso una funcion asincrona con async/await
const guardarEnApi = async () => {
    try {
        mostrarMensajeApi("⏳ Guardando en la API...", "exito");

        // Recorro las tareas y las envio a la API
        // Uso JSONPlaceholder como API de prueba
        const promesas = gestorTareas.tareas.map(async (tarea) => {
            const respuesta = await fetch("https://jsonplaceholder.typicode.com/todos", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    title: tarea.descripcion,
                    completed: tarea.estado === "completada",
                    userId: 1
                })
            });

            // Verifico que la respuesta sea correcta
            if (!respuesta.ok) {
                throw new Error(`Error en la petición: ${respuesta.status}`);
            }

            return await respuesta.json();
        });

        // Espero a que todas las promesas se resuelvan
        const resultados = await Promise.all(promesas);

        mostrarMensajeApi(`✅ Se guardaron ${resultados.length} tareas en la API`, "exito");
        console.log("Tareas guardadas en API:", resultados);
    } catch (error) {
        // Manejo de errores con try/catch (Paso 5)
        mostrarMensajeApi(`❌ Error al guardar en API: ${error.message}`, "error");
        console.error("Error al guardar en API:", error);
    }
};

// ============================================
// PASO 5: CARGAR DESDE API (JSONPlaceholder)
// Uso fetch() con GET
// ============================================

const cargarDesdeApi = async () => {
    try {
        mostrarMensajeApi("⏳ Cargando desde la API...", "exito");

        // Hago una peticion GET a la API
        const respuesta = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=5");

        // Verifico que la respuesta sea correcta
        if (!respuesta.ok) {
            throw new Error(`Error en la petición: ${respuesta.status}`);
        }

        // Convierto la respuesta a JSON
        const datos = await respuesta.json();

        // Limpio las tareas actuales
        gestorTareas.tareas = [];

        // Agrego las tareas de la API al gestor
        datos.forEach((dato) => {
            // Uso destructuring para sacar las propiedades (Paso 2: ES6)
            const { title, completed } = dato;

            const tarea = gestorTareas.agregarTarea(title);
            if (completed) {
                tarea.cambiarEstado(); // si esta completada cambio el estado
            }
        });

        // Muestro las tareas en el DOM
        mostrarTareas();
        mostrarMensajeApi(`✅ Se cargaron ${datos.length} tareas desde la API`, "exito");
        console.log("Tareas cargadas desde API:", datos);
    } catch (error) {
        // Manejo de errores con try/catch (Paso 5)
        mostrarMensajeApi(`❌ Error al cargar desde API: ${error.message}`, "error");
        console.error("Error al cargar desde API:", error);
    }
};

// ============================================
// EVENTOS DE LOS BOTONES DE API Y localStorage
// ============================================

document.getElementById("btn-guardar-api").addEventListener("click", guardarEnApi);
document.getElementById("btn-cargar-api").addEventListener("click", cargarDesdeApi);
document.getElementById("btn-guardar-local").addEventListener("click", guardarEnLocalStorage);
document.getElementById("btn-cargar-local").addEventListener("click", cargarDesdeLocalStorage);

// ============================================
// MOSTRAR LAS TAREAS INICIALES
// (las que se crearon como ejemplo en clases.js)
// ============================================

mostrarTareas();
console.log("✅ TaskFlow cargado correctamente!");
