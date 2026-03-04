// Array de objetos (catálogo)
const catalogo = [
    { id: 1, nombre: "Laptop", precio: 2500 },
    { id: 2, nombre: "Mouse", precio: 80 },
    { id: 3, nombre: "Teclado", precio: 150 },
    { id: 4, nombre: "Monitor", precio: 900 },
    { id: 5, nombre: "Audífonos", precio: 200 }
];

const contenedor = document.getElementById("catalogo");
const buscador = document.getElementById("buscador");
const total = document.getElementById("total");
const filtrados = document.getElementById("filtrados");

// Mostrar KPIs
function actualizarKPIs(lista) {
    total.textContent = catalogo.length;
    filtrados.textContent = lista.length;
}

// Renderizado dinámico
function renderizar(lista) {
    contenedor.innerHTML = "";

    lista.forEach(producto => {
        contenedor.innerHTML += `
            <div class="card">
                <h3>${producto.nombre}</h3>
                <p>Precio: $${producto.precio}</p>
            </div>
        `;
    });

    actualizarKPIs(lista);
}

// Buscador en tiempo real
buscador.addEventListener("input", () => {
    const texto = buscador.value.toLowerCase();

    const filtrado = catalogo.filter(producto =>
        producto.nombre.toLowerCase().includes(texto)
    );

    console.log("Filtrado:", filtrado);

    renderizar(filtrado);
});

// Mostrar todos
function mostrarTodos() {
    renderizar(catalogo);
}

// Ordenar por precio
function ordenarPorPrecio() {
    const ordenado = [...catalogo].sort((a, b) => a.precio - b.precio);
    renderizar(ordenado);
}

// console.log visible
console.log("Catálogo cargado:", catalogo);

// Inicializar
renderizar(catalogo);