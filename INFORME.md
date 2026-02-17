# Informe del Proyecto - TaskFlow: Aplicación de Gestión de Tareas

## Descripción General
TaskFlow es una aplicación web que permite gestionar tareas de manera eficiente. La hice usando JavaScript moderno con orientación a objetos, eventos del DOM, asincronía y consumo de APIs.

## Estructura del Proyecto
El proyecto tiene los siguientes archivos:

- **index.html** → Estructura HTML con el formulario y la lista de tareas
- **styles.css** → Estilos visuales de la aplicación
- **clases.js** → Clases Tarea y GestorTareas (POO)
- **app.js** → Lógica principal, eventos, asincronía y APIs

## Explicación por Paso

### Paso 1: Orientación a Objetos
Creé dos clases principales:
- **Clase Tarea**: Tiene propiedades como `id`, `descripcion`, `estado` y `fechaCreacion`. Tiene métodos para cambiar el estado y obtener información.
- **Clase GestorTareas**: Administra un array de tareas. Tiene métodos para agregar, eliminar, editar, filtrar y buscar tareas.

### Paso 2: Características ES6+
Usé las siguientes funcionalidades modernas:
- **let y const** en vez de var para declarar variables
- **Template literals** con backticks para armar textos con variables
- **Arrow functions** (=>) para escribir funciones más cortas
- **Destructuring** para sacar propiedades de objetos, por ejemplo: `const { id, descripcion, estado } = tarea`
- **Spread operator** (...) para copiar arrays y agregar elementos

### Paso 3: Eventos y Manipulación del DOM
Implementé los siguientes eventos:
- **submit**: Para capturar cuando el usuario envía el formulario
- **click**: Para los botones de completar, editar y eliminar
- **mouseover / mouseout**: Para efectos visuales al pasar el mouse sobre tareas y el input
- **keyup**: Para detectar cuando el usuario presiona Enter al editar una tarea, y también para buscar tareas mientras escribe

La lista de tareas se crea dinámicamente con `document.createElement()` y `innerHTML`.

### Paso 4: JavaScript Asíncrono
- **setTimeout**: Simulo un retardo de 1 segundo al agregar una tarea (como si fuera una petición al servidor)
- **setTimeout (notificación)**: La notificación de "tarea agregada" aparece después de 2 segundos
- **setInterval**: Creé un contador regresivo para tareas con fecha límite que se actualiza cada segundo mostrando días, horas, minutos y segundos restantes

### Paso 5: Consumo de APIs
- **fetch() con POST**: Envío las tareas a JSONPlaceholder (API de prueba)
- **fetch() con GET**: Cargo tareas desde JSONPlaceholder
- **localStorage**: Guardo y cargo tareas en el almacenamiento local del navegador
- **try/catch**: Manejo errores en todas las peticiones asíncronas
- **async/await**: Uso funciones asíncronas para manejar las promesas de fetch

## Cómo usar la aplicación
1. Abrir `index.html` en el navegador
2. Escribir una tarea en el campo de texto
3. Opcionalmente agregar una fecha límite
4. Hacer click en "Agregar Tarea"
5. Usar los botones para completar, editar o eliminar tareas
6. Usar los filtros para ver tareas pendientes o completadas
7. Guardar/cargar tareas con localStorage o la API

## Tecnologías utilizadas
- HTML5
- CSS3
- JavaScript (ES6+)
- API: JSONPlaceholder (https://jsonplaceholder.typicode.com)
- localStorage del navegador
