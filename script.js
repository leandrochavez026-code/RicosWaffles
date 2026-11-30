/* ==================================
1. CONFIGURACIÓN DEL MENÚ
================================== */

const productos = [
    {
        id: 1,
        nombre: "Waffle sencillo",
        descripcion: "Waffle con fruta y miel.",
        precio: 20,
        imagen: "waffle-sencillo.jpeg",
        agotado: false,
        permiteMasSabor: true,
        categorias: {
            frutas: 1,
            mieles: 1,
            decoraciones: 1
        }
    },
    {
        id: 2,
        nombre: "Waffle completo",
        descripcion: "Waffle con frutas y complementos.",
        precio: 30,
        imagen: "waffle-completo.jpeg",
        agotado: false,
        permiteMasSabor: true,
        categorias: {
            frutas: 2,
            complementos: 1,
            esencias: 1,
            mieles: 1,
            decoraciones: 1
        }
    },
    {
        id: 3,
        nombre: "Oblea",
        descripcion: "Oblea con dulce de leche",
        precio: 10,
        imagen: "oblea.jpeg",
        agotado: true,
        sinPersonalizacion: true,
        permiteMasSabor: false,
        categorias: {}
    },
    {
        id: 4,
        nombre: "Coca-Cola lata 354 ml",
        descripcion: "Bebida refrescante para cualquier momento.",
        precio: 10,
        imagen: "coca-cola-lata.jpeg",
        agotado: false,
        sinPersonalizacion: true,
        permiteMasSabor: false,
        categorias: {}
    },
    {
        id: 5,
        nombre: "Coca-Cola Zero 300 ml",
        descripcion: "Todo el sabor, sin azúcar.",
        precio: 5,
        imagen: "coca-cola-zero-300ml.png",
        agotado: true,
        sinPersonalizacion: true,
        permiteMasSabor: false,
        categorias: {}
    },
    {
        id: 6,
        nombre: "Batido",
        descripcion: "El complemento perfecto para elevar el sabor de tu waffle.",
        precio: 20,
        imagen: "batido.jpeg",
        agotado: false,
        sinPersonalizacion: false,
        permiteMasSabor: false,
        categorias: {
            saboresBatido: 1,
            basesBatido: 1,
            esenciasBatido: 1,
            complementosBatido: 1,
            decoracionesBatido: 2
        }
    },
    {
        id: 7,
        nombre: "¡EXCLUSIVO! Waffle sencillo + Batido",
        descripcion: "Disfruta tu waffle sencillo y un batido por precio especial.",
        precio: 35,
        imagen: "combo-sencillo-batido.webp",
        agotado: false,
        sinPersonalizacion: false,
        permiteMasSabor: false,
        etiqueta: "¡EXCLUSIVO!",
        categorias: {
            frutas: 1,
            mieles: 1,
            decoraciones: 1,
            saboresBatido: 1,
            basesBatido: 1,
            esenciasBatido: 1,
            complementosBatido: 1,
            decoracionesBatido: 2
        }
    },
    {
        id: 8,
        nombre: "¡EXCLUSIVO! Waffle completo + Batido",
        descripcion: "Waffle completo acompañado de un batido por precio especial.",
        precio: 45,
        imagen: "combo-completo-batido.webp",
        agotado: false,
        sinPersonalizacion: false,
        permiteMasSabor: false,
        etiqueta: "¡EXCLUSIVO!",
        categorias: {
            frutas: 2,
            complementos: 1,
            esencias: 1,
            mieles: 1,
            decoraciones: 1,
            saboresBatido: 1,
            basesBatido: 1,
            esenciasBatido: 1,
            complementosBatido: 1,
            decoracionesBatido: 2
        }
    }
];

/* ==================================
2. CONFIGURACIÓN DE INGREDIENTES
================================== */

const ingredientes = {
    frutas: [
        { nombre: "Melocotón", agotado: false },
        { nombre: "Banano", agotado: false },
        { nombre: "Fresa", agotado: false }
    ],

    complementos: [
        { nombre: "Crema batida", agotado: false },
        { nombre: "Nutella", agotado: false }
    ],

    esencias: [
        { nombre: "Chocolate", agotado: false },
        { nombre: "Dulce de Leche", agotado: false },
        { nombre: "Esencia de Fresa", agotado: false },
        { nombre: "Leche Condensada", agotado: false }
    ],

    mieles: [
        { nombre: "Miel de abeja", agotado: false },
        { nombre: "Miel de maple", agotado: false }
    ],

    decoraciones: [
        { nombre: "Palillos dulces", agotado: false }
    ],

    saboresBatido: [
        { nombre: "Batido de banano", agotado: false },
        { nombre: "Batido de fresa", agotado: false }
    ],

    basesBatido: [
        { nombre: "Agua", agotado: false },
        { nombre: "Leche", agotado: false }
    ],

    esenciasBatido: [
        { nombre: "Chocolate", agotado: false },
        { nombre: "Esencia de Fresa", agotado: false },
        { nombre: "Dulce de Leche", agotado: false }
    ],

    complementosBatido: [
        { nombre: "Crema batida", agotado: false }
    ],

    decoracionesBatido: [
        { nombre: "Coco rayado", agotado: false },
        { nombre: "Palillos dulces", agotado: false }
    ]
};

const nombresCategorias = {
    frutas: "Frutas",
    complementos: "Complementos",
    esencias: "Esencias",
    mieles: "Mieles",
    decoraciones: "Decoraciones",
    saboresBatido: "Sabor del batido",
    basesBatido: "Base del batido",
    esenciasBatido: "Esencias del batido",
    complementosBatido: "Complementos del batido",
    decoracionesBatido: "Decoraciones del batido"
};

/* ==================================
3. CONFIGURACIÓN GENERAL Y ENTREGA
================================== */

const telefono = "50241314186";
const PRECIO_MAS_SABOR = 5;
const PRECIO_ENVIO = 10;
const DIRECCION_CLINICA = "Zona 5, 33 avenida, 20-01";
const carrito = [];
let modalidadPedido = null;

const contenedor = document.getElementById("contenedor-productos");
const resumen = document.getElementById("resumen-pedido");
const totalElemento = document.getElementById("total");

// Selector de entrega
const selectorEntrega = document.createElement("section");
selectorEntrega.id = "selector-entrega";

selectorEntrega.innerHTML = `
    <h2>¿Cómo deseas recibir tu pedido?</h2>
    <p>Elige una opción antes de agregar productos.</p>

    <div class="opciones-entrega">
        <button type="button" data-entrega="clinica">
            Recoger en la clínica
        </button>

        <button type="button" data-entrega="domicilio">
            A domicilio (+Q10)
        </button>
    </div>

    <div id="detalle-entrega" aria-live="polite"></div>
`;

contenedor.parentNode.insertBefore(selectorEntrega, contenedor);

selectorEntrega.addEventListener("click", event => {
    const boton = event.target.closest("[data-entrega]");

    if (!boton) return;

    modalidadPedido = boton.dataset.entrega;

    selectorEntrega.querySelectorAll("[data-entrega]").forEach(b => {
        b.classList.toggle("entrega-activa", b === boton);
    });

    const detalle = document.getElementById("detalle-entrega");

    if (modalidadPedido === "clinica") {
        detalle.innerHTML = `
            <p>
                ${DIRECCION_CLINICA}<br>
                ¡Se le pagará lo correspondiente a la secretaria y en unos minutos su pedido estará con usted para que lo pueda disfrutar!
            </p>
        `;
    } else {
        detalle.innerHTML = `
            <p>
                ¡Si paga en efectivo, se le pagará al repartidor cuando llegue a su domicilio; pero si escoge transferencia, primero se comprobará el comprobante y su waffle estará en camino!
            </p>

            <p>
                Entregas únicamente en gran parte de Zona 5.
                Envío Q10, sin compra mínima.
                Comparte tu dirección y ubicación por WhatsApp.
            </p>
        `;
    }

    actualizarResumen();
});

/* ==================================
4. CREAR VENTANA DE PERSONALIZACIÓN
================================== */

const ventana = document.createElement("dialog");
ventana.id = "ventana-personalizacion";

ventana.innerHTML = `
    <div class="personalizador">
        <h2 id="titulo-personalizador"></h2>
        <p id="descripcion-personalizador"></p>

        <div id="opciones-personalizador"></div>

        <label class="opcion-mas-sabor">
            <input type="checkbox" id="mas-sabor">
            ¡Más Sabor! - Chispas de chocolate (+Q5)
        </label>

        <div class="botones-personalizador">
            <button type="button" id="cancelar-personalizacion">
                Cancelar
            </button>

            <button type="button" id="guardar-personalizacion">
                Agregar al pedido
            </button>
        </div>
    </div>
`;

document.body.appendChild(ventana);


/* ==================================
5. ESTILOS DE LA VENTANA
================================== */

const estilosVentana = document.createElement("style");

estilosVentana.textContent = `
    #ventana-personalizacion {
        width: min(90%, 600px);
        max-height: 85vh;
        overflow-y: auto;
        border: none;
        border-radius: 16px;
        padding: 0;
        background: white;
        color: #222;
    }

    #ventana-personalizacion::backdrop {
        background: rgba(0, 0, 0, 0.65);
    }

    .personalizador {
        padding: 24px;
        text-align: left;
    }

    .personalizador h2 {
        margin-top: 0;
    }

    .grupo-ingredientes {
        margin: 22px 0;
    }

    .grupo-ingredientes h3 {
        margin-bottom: 10px;
    }

    .opciones-ingredientes {
        display: flex;
        flex-wrap: wrap;
        gap: 9px;
    }

    .opcion-ingrediente {
        border: 1px solid #bbb;
        border-radius: 9px;
        padding: 9px 12px;
        background: #f5f5f5;
        color: #222;
        cursor: pointer;
    }

    .opcion-ingrediente.seleccionado {
        background: #d8f3e1;
        border-color: #279653;
    }

    .opcion-ingrediente:disabled {
        opacity: 0.45;
        cursor: not-allowed;
    }

    .opcion-sin {
        background: #e9e9e9;
        border-style: dashed;
    }

    .opcion-mas-sabor {
        display: block;
        margin: 22px 0;
        padding: 12px;
        background: #fff1cc;
        border-radius: 9px;
        cursor: pointer;
    }

    .botones-personalizador {
        display: flex;
        justify-content: space-between;
        gap: 10px;
        margin-top: 24px;
    }

    .botones-personalizador button {
        padding: 11px 16px;
        border: none;
        border-radius: 8px;
        cursor: pointer;
    }

    #guardar-personalizacion {
        background: #168b50;
        color: white;
    }

    #cancelar-personalizacion {
        background: #ddd;
        color: #222;
    }

    .ingrediente-agotado {
        text-decoration: line-through;
    }

    .etiqueta-exclusivo {
        display: inline-block;
        margin: 6px 0;
        padding: 5px 10px;
        border-radius: 999px;
        background: #fff1cc;
        color: #8a5200;
        font-weight: bold;
        font-size: 0.85rem;
    }

    .item-carrito {
        border-bottom: 1px solid #ddd;
        padding: 12px 0;
    }

    .item-carrito p {
        margin: 5px 0;
    }

    .acciones-carrito {
        display: flex;
        gap: 8px;
        margin-top: 8px;
    }

    .acciones-carrito button {
        cursor: pointer;
    }

    .control-fruta {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        width: 100%;
        padding: 8px 12px;
        border: 1px solid #ddd;
        border-radius: 9px;
        background: #f5f5f5;
    }

    .cantidad-fruta {
        display: flex;
        align-items: center;
        gap: 12px;
    }

    .cantidad-fruta button {
        width: 32px;
        height: 32px;
        border: none;
        border-radius: 7px;
        background: #d8eaff;
        cursor: pointer;
        font-size: 18px;
    }

    .cantidad-fruta button:disabled {
        opacity: 0.4;
        cursor: not-allowed;
    }

    .encabezado-item-carrito {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 8px;
    }

    .encabezado-item-carrito button {
        padding: 7px 10px;
        border: none;
        border-radius: 7px;
        background: #d8eaff;
        cursor: pointer;
    }

    /* Pestañas de personalización para los combos */

    .pestanas-combo {
        display: flex;
        gap: 10px;
        margin: 18px 0;
    }

    .pestana-combo {
        flex: 1;
        padding: 12px;
        border: none;
        border-radius: 10px;
        background: #eeeeee;
        color: #333;
        font-weight: bold;
        font-size: 15px;
        cursor: pointer;
    }

    .pestana-combo.activa {
        background: #b3e5fc;
        color: #075985;
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.12);
    }

    .seccion-combo {
        padding: 8px 0;
    }

    .titulo-seccion-combo {
        margin: 15px 0;
        padding: 10px;
        border-radius: 10px;
        font-size: 20px;
        text-align: center;
    }

    .titulo-waffle {
        background: #e8f5ff;
        color: #0277bd;
    }

    .titulo-batido {
        background: #fff0dc;
        color: #a66000;
    }

    @media (max-width: 480px) {
        .personalizador {
            padding: 17px;
        }

        .botones-personalizador {
            flex-direction: column;
        }
    }
`;

document.head.appendChild(estilosVentana);


/* ==================================
6. ESTADO DEL PERSONALIZADOR
================================== */

let productoActual = null;
let indiceEdicion = null;
let selecciones = {};
let pestanaComboActiva = "waffle";


/* ==================================
7. MOSTRAR PRODUCTOS
================================== */

function mostrarProductos() {
    contenedor.innerHTML = "";

    productos.forEach(producto => {
        const tarjeta = document.createElement("article");
        tarjeta.className = "tarjeta";

        const textoBoton = producto.sinPersonalizacion
            ? "Agregar al pedido"
            : "Personalizar y agregar";

        tarjeta.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}">

            <h3>${producto.nombre}</h3>

            ${
                producto.etiqueta
                ? `<span class="etiqueta-exclusivo">${producto.etiqueta}</span>`
                : ""
            }

            <p>${producto.descripcion}</p>

            <span class="precio">
                Q${producto.precio.toFixed(2)}
            </span>

            ${
                producto.agotado
                ? `<span class="agotado">¡Agotado!</span>`
                : `<button class="boton-agregar" data-id="${producto.id}">
                    ${textoBoton}
                   </button>`
            }
        `;

        contenedor.appendChild(tarjeta);
    });
}


/* ==================================
8. ABRIR PERSONALIZADOR
================================== */

function abrirPersonalizador(producto, indice = null) {
    if (!producto || producto.agotado) return;

    productoActual = producto;
    indiceEdicion = indice;

    // Los combos siempre comienzan en la pestaña Waffle.
    if (producto.id === 7 || producto.id === 8) {
        pestanaComboActiva = "waffle";
    }

    if (indice !== null) {
        const anterior = carrito[indice];

        selecciones = JSON.parse(
            JSON.stringify(anterior.selecciones || {})
        );

        const inputMasSabor = document.getElementById("mas-sabor");

        if (inputMasSabor) {
            inputMasSabor.checked = !!anterior.masSabor;
        }

    } else {
        selecciones = {};

        if (producto.categorias) {
            Object.keys(producto.categorias).forEach(categoria => {
                selecciones[categoria] = [];
            });
        }

        // ¡Más Sabor! activado por defecto.
        const inputMasSabor = document.getElementById("mas-sabor");

        if (inputMasSabor) {
            inputMasSabor.checked = producto.permiteMasSabor !== false;
        }
    }

    document.getElementById("titulo-personalizador").textContent =
        producto.nombre;

    document.getElementById("descripcion-personalizador").textContent =
        `Precio base: Q${producto.precio.toFixed(2)}`;

    document.getElementById("guardar-personalizacion").textContent =
        indice === null ? "Agregar al pedido" : "Guardar cambios";

    const opcionMasSabor = document.querySelector(".opcion-mas-sabor");

    if (opcionMasSabor) {
        opcionMasSabor.style.display =
            producto.permiteMasSabor !== false ? "block" : "none";
    }

    mostrarOpciones();
    ventana.showModal();
}


/* ==================================
9. MOSTRAR OPCIONES DE INGREDIENTES
================================== */

function mostrarOpciones() {
    const contenedorOpciones =
        document.getElementById("opciones-personalizador");

    contenedorOpciones.innerHTML = "";

    if (!productoActual || !productoActual.categorias) return;

    const esCombo = productoActual.id === 7 || productoActual.id === 8;

    const categorias = Object.entries(productoActual.categorias);

    const categoriasWaffle = categorias.filter(
        ([categoria]) => !categoria.endsWith("Batido")
    );

    const categoriasBatido = categorias.filter(
        ([categoria]) => categoria.endsWith("Batido")
    );

    // Crear cada grupo de ingredientes.
    function crearGrupo(categoria, limite, destino) {
        const grupo = document.createElement("section");
        grupo.className = "grupo-ingredientes";

        const titulo = document.createElement("h3");
        titulo.textContent =
            `${nombresCategorias[categoria]} (máximo ${limite})`;

        grupo.appendChild(titulo);

        const opciones = document.createElement("div");
        opciones.className = "opciones-ingredientes";

        // Botón para no seleccionar ingredientes.
        const botonSin = document.createElement("button");
        botonSin.type = "button";
        botonSin.className = "opcion-ingrediente opcion-sin";

        botonSin.textContent =
            `Sin ${nombresCategorias[categoria].toLowerCase()}`;

        if ((selecciones[categoria] || []).length === 0) {
            botonSin.classList.add("seleccionado");
        }

        botonSin.addEventListener("click", () => {
            selecciones[categoria] = [];
            mostrarOpciones();
        });

        opciones.appendChild(botonSin);

        // Selector de frutas con cantidades.
        if (categoria === "frutas") {
            ingredientes.frutas.forEach(ingrediente => {
                const cantidad = (selecciones.frutas || []).filter(
                    nombre => nombre === ingrediente.nombre
                ).length;

                const fila = document.createElement("div");
                fila.className = "control-fruta";

                const nombre = document.createElement("span");

                nombre.textContent = ingrediente.agotado
                    ? `${ingrediente.nombre} (Agotado)`
                    : ingrediente.nombre;

                if (ingrediente.agotado) {
                    nombre.className = "ingrediente-agotado";
                }

                const controles = document.createElement("div");
                controles.className = "cantidad-fruta";

                const menos = document.createElement("button");
                menos.type = "button";
                menos.textContent = "−";
                menos.disabled = cantidad === 0;

                menos.addEventListener("click", () => {
                    const posicion =
                        (selecciones.frutas || []).indexOf(
                            ingrediente.nombre
                        );

                    if (posicion !== -1) {
                        selecciones.frutas.splice(posicion, 1);
                        mostrarOpciones();
                    }
                });

                const numero = document.createElement("span");
                numero.textContent = cantidad;

                const mas = document.createElement("button");
                mas.type = "button";
                mas.textContent = "+";

                mas.disabled =
                    ingrediente.agotado ||
                    (selecciones.frutas || []).length >= limite;

                mas.addEventListener("click", () => {
                    if (
                        !ingrediente.agotado &&
                        (selecciones.frutas || []).length < limite
                    ) {
                        if (!selecciones.frutas) {
                            selecciones.frutas = [];
                        }

                        selecciones.frutas.push(ingrediente.nombre);
                        mostrarOpciones();
                    }
                });

                controles.appendChild(menos);
                controles.appendChild(numero);
                controles.appendChild(mas);

                fila.appendChild(nombre);
                fila.appendChild(controles);

                opciones.appendChild(fila);
            });

        } else {
            // Selectores normales para las demás categorías.
            ingredientes[categoria].forEach(ingrediente => {
                const boton = document.createElement("button");
                boton.type = "button";
                boton.className = "opcion-ingrediente";

                const seleccionado =
                    (selecciones[categoria] || []).includes(
                        ingrediente.nombre
                    );

                boton.textContent = ingrediente.agotado
                    ? `${ingrediente.nombre} (Agotado)`
                    : ingrediente.nombre;

                if (seleccionado) {
                    boton.classList.add("seleccionado");
                }

                if (ingrediente.agotado) {
                    boton.disabled = true;
                    boton.classList.add("ingrediente-agotado");
                }

                if (
                    (selecciones[categoria] || []).length >= limite &&
                    !seleccionado
                ) {
                    boton.disabled = true;
                }

                boton.addEventListener("click", () => {
                    if (ingrediente.agotado) return;

                    if (!selecciones[categoria]) {
                        selecciones[categoria] = [];
                    }

                    const seleccionados = selecciones[categoria];

                    if (seleccionados.includes(ingrediente.nombre)) {
                        selecciones[categoria] =
                            seleccionados.filter(
                                nombre => nombre !== ingrediente.nombre
                            );
                    } else if (seleccionados.length < limite) {
                        seleccionados.push(ingrediente.nombre);
                    }

                    mostrarOpciones();
                });

                opciones.appendChild(boton);
            });
        }

        grupo.appendChild(opciones);
        destino.appendChild(grupo);
    }

    // PERSONALIZACIÓN DE LOS COMBOS.
    if (esCombo) {
        const pestanas = document.createElement("div");
        pestanas.className = "pestanas-combo";

        const botonWaffle = document.createElement("button");
        botonWaffle.type = "button";
        botonWaffle.className = "pestana-combo";
        botonWaffle.textContent = "Waffle";

        const botonBatido = document.createElement("button");
        botonBatido.type = "button";
        botonBatido.className = "pestana-combo";
        botonBatido.textContent = "Batido";

        botonWaffle.classList.toggle(
            "activa",
            pestanaComboActiva === "waffle"
        );

        botonBatido.classList.toggle(
            "activa",
            pestanaComboActiva === "batido"
        );

        botonWaffle.addEventListener("click", () => {
            pestanaComboActiva = "waffle";
            mostrarOpciones();
        });

        botonBatido.addEventListener("click", () => {
            pestanaComboActiva = "batido";
            mostrarOpciones();
        });

        pestanas.appendChild(botonWaffle);
        pestanas.appendChild(botonBatido);

        contenedorOpciones.appendChild(pestanas);

        const seccion = document.createElement("section");
        seccion.className = "seccion-combo";

        const tituloSeccion = document.createElement("h3");
        tituloSeccion.className = "titulo-seccion-combo";

        const categoriasActivas =
            pestanaComboActiva === "waffle"
                ? categoriasWaffle
                : categoriasBatido;

        if (pestanaComboActiva === "waffle") {
            tituloSeccion.textContent = "Personaliza tu Waffle";
            tituloSeccion.classList.add("titulo-waffle");
        } else {
            tituloSeccion.textContent = "Personaliza tu Batido";
            tituloSeccion.classList.add("titulo-batido");
        }

        seccion.appendChild(tituloSeccion);

        categoriasActivas.forEach(([categoria, limite]) => {
            crearGrupo(categoria, limite, seccion);
        });

        contenedorOpciones.appendChild(seccion);

    } else {
        // Productos individuales: mostrar todas sus opciones.
        categorias.forEach(([categoria, limite]) => {
            crearGrupo(categoria, limite, contenedorOpciones);
        });
    }
}

/* ==================================
10. GUARDAR PRODUCTO EN EL CARRITO
================================== */

function lanzarEfectoCarrito() {
    const boton = document.getElementById("guardar-personalizacion");
    if (!boton) return;

    const rect = boton.getBoundingClientRect();
    const centroX = rect.left + rect.width / 2;
    const centroY = rect.top + rect.height / 2;

    const colores = [
        "#1677ff", // Azul
        "#ff3030", // Rojo
        "#a855f7", // Morado
        "#14532d", // Verde oscuro
        "#38d9ff", // Celeste
        "#ffd21f"  // Amarillo
    ];

    const estallido = document.createElement("div");
    estallido.className = "efecto-particulas-carrito";
    estallido.style.left = `${centroX}px`;
    estallido.style.top = `${centroY}px`;

    document.body.appendChild(estallido);

    for (let i = 0; i < 18; i++) {
        const particula = document.createElement("span");
        const angulo = (Math.PI * 2 * i) / 18;
        const distancia = 34 + Math.random() * 34;

        const dx = Math.cos(angulo) * distancia;
        const dy = Math.sin(angulo) * distancia;

        particula.style.setProperty("--dx", `${dx}px`);
        particula.style.setProperty("--dy", `${dy}px`);
        particula.style.setProperty(
            "--giro",
            `${Math.random() * 220 - 110}deg`
        );

        particula.style.background = colores[i % colores.length];
        particula.style.animationDelay = `${Math.random() * 70}ms`;

        estallido.appendChild(particula);
    }

    boton.classList.remove("pulso-carrito");
    void boton.offsetWidth;
    boton.classList.add("pulso-carrito");

    window.setTimeout(() => {
        estallido.remove();
        boton.classList.remove("pulso-carrito");
    }, 750);
}

document.getElementById("guardar-personalizacion")
    .addEventListener("click", () => {

        if (!productoActual) return;

        // Comprobar que el batido tenga una base líquida.
        if (
            productoActual.categorias?.basesBatido &&
            (!selecciones.basesBatido ||
             selecciones.basesBatido.length === 0)
        ) {
            alert("¡Tu batido necesita una base! Elige Agua o Leche.");

            if (
                productoActual.id === 7 ||
                productoActual.id === 8
            ) {
                pestanaComboActiva = "batido";
                mostrarOpciones();
            }

            return;
        }

        const inputMasSabor = document.getElementById("mas-sabor");

        const masSabor = inputMasSabor
            ? inputMasSabor.checked
            : false;

        const precioFinal =
            productoActual.precio +
            (masSabor ? PRECIO_MAS_SABOR : 0);

        const nuevoProducto = {
            id: productoActual.id,
            nombre: productoActual.nombre,
            precioBase: productoActual.precio,
            precio: precioFinal,
            masSabor: masSabor,
            permiteMasSabor: productoActual.permiteMasSabor,

            selecciones: JSON.parse(
                JSON.stringify(selecciones)
            )
        };

        const esNuevoProducto = indiceEdicion === null;

        if (!esNuevoProducto) {
            carrito[indiceEdicion] = nuevoProducto;
        } else {
            carrito.push(nuevoProducto);
            lanzarEfectoCarrito();
        }

        actualizarResumen();

        // Dejar visible el pulso antes de cerrar el personalizador.
        if (esNuevoProducto) {
            window.setTimeout(() => ventana.close(), 180);
        } else {
            ventana.close();
        }
    });


/* ==================================
11. CANCELAR PERSONALIZACIÓN
================================== */

document.getElementById("cancelar-personalizacion")
    .addEventListener("click", () => {
        ventana.close();
    });


/* ==================================
12. ABRIR PERSONALIZADOR DESDE EL MENÚ
================================== */

contenedor.addEventListener("click", event => {
    const boton = event.target.closest(".boton-agregar");

    if (!boton) return;

    const id = Number(boton.dataset.id);
    const producto = productos.find(p => p.id === id);

    if (!producto || producto.agotado) return;

    if (producto.sinPersonalizacion) {
        const nuevoProducto = {
            id: producto.id,
            nombre: producto.nombre,
            precioBase: producto.precio,
            precio: producto.precio,
            masSabor: false,
            permiteMasSabor: false,
            selecciones: {}
        };

        carrito.push(nuevoProducto);
        actualizarResumen();

    } else {
        abrirPersonalizador(producto);
    }
});

/* ==================================
13. CALCULAR TOTAL DEL CARRITO
================================== */

function calcularSubtotal() {
    return carrito.reduce(
        (suma, producto) => suma + producto.precio,
        0
    );
}

function calcularEnvio() {
    return modalidadPedido === "domicilio"
        ? PRECIO_ENVIO
        : 0;
}

function calcularTotal() {
    return calcularSubtotal() + calcularEnvio();
}

/* ==================================
14. MOSTRAR RESUMEN DEL PEDIDO
================================== */

function actualizarResumen() {
    resumen.innerHTML = "";

    if (carrito.length === 0) {
        resumen.innerHTML =
            '<p class="vacio">Todavía no has agregado productos.</p>';
    }

    carrito.forEach((producto, indice) => {
        const elemento = document.createElement("div");
        elemento.className = "item-carrito";

        const encabezado = document.createElement("div");
        encabezado.className = "encabezado-item-carrito";

        const titulo = document.createElement("strong");

        titulo.textContent =
            `${producto.nombre} - Q${producto.precio.toFixed(2)}`;

        const repetir = document.createElement("button");
        repetir.type = "button";
        repetir.textContent = "Pedir lo mismo";

        repetir.addEventListener("click", () => {
            const copia = JSON.parse(JSON.stringify(producto));
            carrito.push(copia);
            actualizarResumen();
        });

        encabezado.appendChild(titulo);
        encabezado.appendChild(repetir);
        elemento.appendChild(encabezado);

        // Mostrar ingredientes seleccionados.
        if (
            producto.selecciones &&
            Object.keys(producto.selecciones).length > 0
        ) {
            Object.entries(producto.selecciones).forEach(
                ([categoria, seleccionados]) => {
                    const detalle = document.createElement("p");

                    detalle.textContent =
                        `${nombresCategorias[categoria]}: ` +
                        (
                            seleccionados.length > 0
                                ? seleccionados.join(", ")
                                : "Ninguno"
                        );

                    elemento.appendChild(detalle);
                }
            );
        }

        // Mostrar ¡Más Sabor!
        if (producto.permiteMasSabor !== false) {
            const sabor = document.createElement("p");

            sabor.textContent = producto.masSabor
                ? "¡Más Sabor!: Chispas de chocolate (+Q5)"
                : "¡Más Sabor!: No";

            elemento.appendChild(sabor);
        }

        // Botones de edición y eliminación.
        const acciones = document.createElement("div");
        acciones.className = "acciones-carrito";

        const productoOriginal = productos.find(
            p => p.id === producto.id
        );

        if (
            productoOriginal &&
            !productoOriginal.sinPersonalizacion
        ) {
            const editar = document.createElement("button");
            editar.type = "button";
            editar.textContent = "Editar";

            editar.addEventListener("click", () => {
                abrirPersonalizador(productoOriginal, indice);
            });

            acciones.appendChild(editar);
        }

        const eliminar = document.createElement("button");
        eliminar.type = "button";
        eliminar.textContent = "Quitar";

        eliminar.addEventListener("click", () => {
            carrito.splice(indice, 1);
            actualizarResumen();
        });

        acciones.appendChild(eliminar);
        elemento.appendChild(acciones);
        resumen.appendChild(elemento);
    });

    // Desglose del total.
    const subtotal = calcularSubtotal();
    const envio = calcularEnvio();

    const modo = modalidadPedido === "clinica"
        ? "Recoger en clínica"
        : modalidadPedido === "domicilio"
            ? "A domicilio"
            : "Sin seleccionar";

    totalElemento.innerHTML = `
        <div class="desglose-total">

            <p>Entrega: ${modo}</p>

            ${
                modalidadPedido === "clinica"
                    ? `<p>Punto de entrega: ${DIRECCION_CLINICA}</p>`
                    : ""
            }

            <p>Subtotal: Q${subtotal.toFixed(2)}</p>

            <p>Envío: Q${envio.toFixed(2)}</p>

            <strong>
                Total: Q${calcularTotal().toFixed(2)}
            </strong>

        </div>
    `;
}

/* ==================================
15. ENVIAR PEDIDO POR WHATSAPP
================================== */

function abrirSelectorPago(nombre, apellido, detalles) {

    const dialogo = document.createElement("dialog");
    dialogo.id = "dialogo-pago";

    dialogo.innerHTML = `
        <div class="dialogo-pago-contenido">

            <h2>¿Cómo deseas pagar?</h2>

            <p>
                Selecciona el método de pago para continuar
                con tu pedido.
            </p>

            <div class="opciones-pago">

                <button type="button" data-pago="efectivo">
                    💵 Efectivo
                </button>

                <button type="button" data-pago="transferencia">
                    🏦 Transferencia
                </button>

            </div>

            <button type="button" id="cerrar-dialogo-pago">
                Cancelar
            </button>

        </div>
    `;

    document.body.appendChild(dialogo);

    dialogo
        .querySelector("#cerrar-dialogo-pago")
        .addEventListener("click", () => dialogo.close());

    dialogo.addEventListener("close", () => dialogo.remove());

    dialogo.querySelectorAll("[data-pago]").forEach(boton => {

        boton.addEventListener("click", () => {

            const pago = boton.dataset.pago;

            let mensaje =
                "¡Hola! Quisiera realizar un pedido.\n\n";

            mensaje += `Nombre: ${nombre} ${apellido}\n`;

            mensaje += `Entrega: ${
                modalidadPedido === "clinica"
                    ? "Recoger en clínica"
                    : "A domicilio"
            }\n`;

            // Punto de recogida.
            if (modalidadPedido === "clinica") {

                mensaje +=
                    `Punto de entrega: ${DIRECCION_CLINICA}\n`;

            } else {

                mensaje +=
                    "Dirección y ubicación: las compartiré por este WhatsApp para confirmar cobertura (Zona 5).\n";
            }

            // Forma de pago.
            mensaje += `Pago: ${
                pago === "efectivo"
                    ? "Efectivo (pagar al recibir)"
                    : "Transferencia Banrural"
            }\n\n`;

            mensaje += "PRODUCTOS:\n\n";

            carrito.forEach((producto, indice) => {

                mensaje +=
                    `${indice + 1}. ${producto.nombre}\n`;

                mensaje +=
                    `Precio base: Q${producto.precioBase.toFixed(2)}\n`;

                // Personalización.
                if (
                    producto.selecciones &&
                    Object.keys(producto.selecciones).length > 0
                ) {
                    Object.entries(producto.selecciones).forEach(
                        ([categoria, seleccionados]) => {

                            mensaje +=
                                `${nombresCategorias[categoria]}: ` +
                                (
                                    seleccionados.length > 0
                                        ? seleccionados.join(", ")
                                        : "Ninguno"
                                ) +
                                "\n";
                        }
                    );
                }

                // Más sabor.
                if (producto.permiteMasSabor !== false) {

                    mensaje += producto.masSabor
                        ? "¡Más Sabor!: Chispas de chocolate (+Q5)\n"
                        : "¡Más Sabor!: No\n";
                }

                mensaje +=
                    `Subtotal: Q${producto.precio.toFixed(2)}\n\n`;
            });

            // Desglose final.
            mensaje +=
                `Subtotal de productos: Q${calcularSubtotal().toFixed(2)}\n`;

            mensaje +=
                `Envío: Q${calcularEnvio().toFixed(2)}\n`;

            mensaje +=
                `TOTAL: Q${calcularTotal().toFixed(2)}\n`;

            // Instrucciones de pago.
            if (pago === "efectivo") {

                mensaje +=
                    "\nEl pago será en efectivo al recibir el pedido.\n";

            } else {

                mensaje +=
                    "\nTransferencia a Banrural, cuenta monetaria: 0310 3500 2118 31. Por favor enviar comprobante por este WhatsApp.\n";
            }

            // Detalles adicionales.
            if (detalles) {
                mensaje +=
                    `\nDetalles adicionales: ${detalles}\n`;
            }

            dialogo.close();

            const enlace =
                `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;

            window.open(enlace, "_blank");
        });
    });

    dialogo.showModal();
}


// Botón para enviar el pedido.
document.getElementById("enviar-pedido")
    .addEventListener("click", () => {

        const nombre =
            document.getElementById("nombre").value.trim();

        const apellido =
            document.getElementById("apellido").value.trim();

        const detalles =
            document.getElementById("detalles").value.trim();

        // Comprobar modalidad de entrega.
        if (!modalidadPedido) {

            alert(
                "Primero elige si recogerás en la clínica o deseas entrega a domicilio."
            );

            selectorEntrega.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

            return;
        }

        // Comprobar nombre.
        if (!nombre || !apellido) {

            alert("Por favor, escribe tu nombre y apellido.");
            return;
        }

        // Comprobar carrito.
        if (carrito.length === 0) {

            alert("Primero agrega al menos un producto.");
            return;
        }

        // Abrir selección de pago.
        abrirSelectorPago(nombre, apellido, detalles);
    });


/* ==================================
16. INICIAR PÁGINA
================================== */

const estilosEntregaPago = document.createElement("style");

estilosEntregaPago.textContent = `
    #selector-entrega {
        margin: 20px auto;
        padding: 18px;
        border-radius: 14px;
        background: #001f3f;
        color: #ffffff;
        text-align: center;
    }

    #selector-entrega h2,
    #selector-entrega p {
        color: #ffffff;
    }

    #selector-entrega .opciones-entrega,
    .opciones-pago {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 10px;
        margin: 15px 0;
    }

    #selector-entrega button {
        padding: 12px 16px;
        border: 1px solid #f4d47a;
        border-radius: 10px;
        cursor: pointer;
        background: #ffffff;
        color: #000000;
    }

    #selector-entrega button.entrega-activa {
        background: #d0d0d0;
        border-color: #e5b83f;
        font-weight: bold;
    }

    /* Explicaciones de entrega */
    #detalle-entrega {
        margin-top: 12px;
        padding: 12px 14px;
        border: 1.5px solid #ffffff;
        border-radius: 10px;
        color: #ffffff;
        background: rgba(255, 255, 255, 0.07);
    }

    #selector-entrega #detalle-entrega p {
        color: #ffffff;
        margin: 6px 0;
    }

    /* Brillo dorado de los botones */
    #selector-entrega .opciones-entrega button {
        position: relative;
        overflow: hidden;
        box-shadow: 0 0 5px rgba(230, 185, 70, 0.45);
        animation: brillo-dorado 2.8s ease-in-out infinite;
    }

    #selector-entrega .opciones-entrega button::after {
        content: "";
        position: absolute;
        top: -30%;
        left: -75%;
        width: 45%;
        height: 160%;
        background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 220, 130, 0.7),
            transparent
        );
        transform: skewX(-22deg);
        animation: destello-dorado 4.5s ease-in-out infinite;
        pointer-events: none;
    }

    #selector-entrega .opciones-entrega button.entrega-activa {
        box-shadow: 0 0 9px rgba(230, 185, 70, 0.65);
    }

    @keyframes brillo-dorado {
        0%, 100% {
            box-shadow: 0 0 4px rgba(230, 185, 70, 0.35);
        }

        50% {
            box-shadow: 0 0 9px rgba(230, 185, 70, 0.7);
        }
    }

    @keyframes destello-dorado {
        0%, 65% {
            left: -75%;
            opacity: 0;
        }

        72% {
            opacity: 1;
        }

        88%, 100% {
            left: 140%;
            opacity: 0;
        }
    }

    /* Pulso arcade al añadir productos */
    #guardar-personalizacion.pulso-carrito {
        animation: pulso-boton-carrito 0.38s ease-out;
    }

    .efecto-particulas-carrito {
        position: fixed;
        width: 1px;
        height: 1px;
        z-index: 99999;
        pointer-events: none;
    }

    .efecto-particulas-carrito span {
        position: absolute;
        left: -5px;
        top: -5px;
        width: 10px;
        height: 13px;
        border-radius: 50% 50% 50% 0;
        opacity: 0;
        animation: particula-carrito
            0.62s cubic-bezier(0.16, 0.75, 0.35, 1) forwards;
    }

    @keyframes pulso-boton-carrito {
        0% {
            transform: scale(1);
        }

        35% {
            transform: scale(1.09);
        }

        65% {
            transform: scale(0.97);
        }

        100% {
            transform: scale(1);
        }
    }

    @keyframes particula-carrito {
        0% {
            transform: translate(0, 0) rotate(0deg) scale(0.25);
            opacity: 0;
        }

        18% {
            opacity: 1;
        }

        100% {
            transform:
                translate(var(--dx), var(--dy))
                rotate(var(--giro))
                scale(1);
            opacity: 0;
        }
    }

    /* Ventana de pago */
    #dialogo-pago {
        margin: auto;
        border: 1px solid #444;
        border-radius: 16px;
        max-width: 420px;
        width: min(90%, 420px);
        padding: 0;
        color: #ffffff;
        background: #050505;
        overflow: hidden;
        animation: pago-aparecer 0.25s ease-out;
    }

    #dialogo-pago::backdrop {
        background: rgba(0, 0, 0, 0.88);
        animation: fondo-pago 2.8s ease-in-out infinite alternate;
    }

    .dialogo-pago-contenido {
        padding: 22px;
        text-align: center;
        background: linear-gradient(
            145deg,
            #050505,
            #171717,
            #080808
        );
        background-size: 200% 200%;
        animation: negro-dinamico 7s ease infinite;
    }

    #dialogo-pago h2,
    #dialogo-pago p {
        color: #ffffff;
    }

    .dialogo-pago-contenido button {
        cursor: pointer;
        border: 0;
        border-radius: 9px;
        padding: 10px 14px;
    }

    .opciones-pago button {
        color: #000000;
        background: #ffffff;
    }

    #cerrar-dialogo-pago {
        color: #000000;
        background: #dddddd;
        margin-top: 10px;
    }

    .desglose-total p {
        margin: 7px 0;
    }

    @keyframes negro-dinamico {
        0% {
            background-position: 0% 50%;
        }

        50% {
            background-position: 100% 50%;
        }

        100% {
            background-position: 0% 50%;
        }
    }

    @keyframes fondo-pago {
        from {
            background-color: rgba(0, 0, 0, 0.82);
        }

        to {
            background-color: rgba(0, 0, 0, 0.96);
        }
    }

    @keyframes pago-aparecer {
        from {
            opacity: 0;
            transform: scale(0.96);
        }

        to {
            opacity: 1;
            transform: scale(1);
        }
    }
`;

document.head.appendChild(estilosEntregaPago);

// Texto del campo de preferencias adicionales.
const campoDetalles = document.getElementById("detalles");

if (campoDetalles) {
    campoDetalles.placeholder =
        "¡Si tienes preferencias sobre las cantidades escogidas, aquí puedes mencionar cómo más lo prefieras!";
}

mostrarProductos();
actualizarResumen();
