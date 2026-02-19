// 1. Nuestra base de datos simulada (ahora con múltiples imágenes por producto)
const baseDatosTenis = [
    {
        id: 1,
        marca: "nike",
        modelo: "Tenis De Skateboarding Nike Sb Heritage Vulc Blanco/rojo",
        precio: 1799,
        // Nota como ahora es un arreglo de varias fotos
        imagenes: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_986028-MLM73094002542_112023-F-tenis-de-skateboarding-nike-sb-heritage-vulc-blancorojo.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_742801-MLM73094002546_112023-F-tenis-de-skateboarding-nike-sb-heritage-vulc-blancorojo.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_893314-MLM73094002544_112023-F-tenis-de-skateboarding-nike-sb-heritage-vulc-blancorojo.webp"
        ]

    },
    {
        id: 2,
        marca: "nike",
        modelo: "Nike Air Monarch Se Tenis Amarillos De Entrenamiento Hombre",
        precio: 1499,
        imagenes: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_927025-MLM93972734989_102025-F-nike-air-monarch-se-tenis-amarillos-de-entrenamiento-hombre.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_783951-MLM93972734997_102025-F-nike-air-monarch-se-tenis-amarillos-de-entrenamiento-hombre.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_819247-MLM93972734987_102025-F-nike-air-monarch-se-tenis-amarillos-de-entrenamiento-hombre.webp"
        ]
    },
    {
        id: 3,
        marca: "nike",
        modelo: "Nike Revolution 8 Tenis Negros De Correr Para Hombre",
        precio: 1699,
        imagenes: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_827607-MLM92094554306_092025-F-nike-revolution-8-tenis-negros-de-correr-para-hombre.webp",
            "https://http2.mlstatic.com/D_Q_NP_803703-MLM92094554296_092025-F-nike-revolution-8-tenis-negros-de-correr-para-hombre.webp"
        ]
     },
    {
        id: 4,
        marca: "nike",
        modelo: "Nike Mc Trainer 3 Tenis Negros De Entrenamiento Para Hombre",
        precio: 1799,
        imagenes: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_809231-MLM103440331751_012026-F-nike-mc-trainer-3-tenis-negros-de-entrenamiento-para-hombre.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_724786-MLM103440331753_012026-F-nike-mc-trainer-3-tenis-negros-de-entrenamiento-para-hombre.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_970645-MLM103440331769_012026-F-nike-mc-trainer-3-tenis-negros-de-entrenamiento-para-hombre.webp"
        ]
    },
    {
        id: 5,
        marca: "nike",
        modelo: "Tenis Entrenamiento Hombre Nike Free Metcon 5 Dv3949-001",
        precio: 2899,
        imagenes: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_819723-MLM102929077228_012026-F-tenis-entrenamiento-hombre-nike-free-metcon-5-dv3949-001.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_652544-MLM77714542347_072024-F-tenis-entrenamiento-hombre-nike-free-metcon-5-dv3949-001.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_760781-MLM77714542353_072024-F-tenis-entrenamiento-hombre-nike-free-metcon-5-dv3949-001.webp"
        ]
        },
    {
        id: 6,
        marca: "nike",
        modelo: "Nike Free Metcon 5 Tenis De Entrenamiento Para Hombre",
        precio: 2609,
        imagenes: [
          "https://http2.mlstatic.com/D_Q_NP_706636-MLM100945870112_122025-F-nike-free-metcon-5-tenis-de-entrenamiento-para-hombre.webp",
          "https://http2.mlstatic.com/D_Q_NP_886770-MLM100945870116_122025-F-nike-free-metcon-5-tenis-de-entrenamiento-para-hombre.webp",
          "https://http2.mlstatic.com/D_Q_NP_915320-MLM100945870104_122025-F-nike-free-metcon-5-tenis-de-entrenamiento-para-hombre.webp"
        ]
        },
    {
        id: 7,
        marca: "adidas",
        modelo: "Tenis adidas Terrex Anylander Senderismo Id0895 Hombre",
        precio: 1599,
        imagenes: [
            "https://http2.mlstatic.com/D_Q_NP_934389-MLA76644960028_062024-F-tenis-adidas-terrex-anylander-senderismo-id0895-hombre.webp",
            "https://http2.mlstatic.com/D_Q_NP_876952-MLA76644960034_062024-F-tenis-adidas-terrex-anylander-senderismo-id0895-hombre.webp",
            "https://http2.mlstatic.com/D_Q_NP_738150-MLA76644960038_062024-F-tenis-adidas-terrex-anylander-senderismo-id0895-hombre.webp"
        ]
        },
    {
        id: 8,
        marca: "adidas",
        modelo: "Tenis adidas Grand Court Lifestyle Estilo Casual Para Mujer",
        precio: 1273,
        imagenes: [
            "https://http2.mlstatic.com/D_Q_NP_877308-MLA99861923245_112025-F.webp"
        ]
        },
    {
        id: 9,
        marca: "adidas",
        modelo: "Tenis adidas Correr Duramo Sl 2 Hombre",
        precio: 1499,
        imagenes: [
            "https://http2.mlstatic.com/D_Q_NP_792339-MLA81101331678_122024-F-tenis-adidas-correr-duramo-sl-2-hombre.webp",
            "https://http2.mlstatic.com/D_Q_NP_951388-MLA81101331684_122024-R-tenis-adidas-correr-duramo-sl-2-hombre.webp",
            "https://http2.mlstatic.com/D_Q_NP_817224-MLA81101331694_122024-F-tenis-adidas-correr-duramo-sl-2-hombre.webp"
        ]
        },
    {
        id: 10,
        marca: "adidas",
        modelo: "Tenis Para Mujer adidas Duramo Rc2 W Correr Jr3236",
        precio: 1129,
        imagenes: [
            "https://http2.mlstatic.com/D_Q_NP_873570-MLA90666079885_082025-F-tenis-para-mujer-adidas-duramo-rc2-w-correr-jr3236.webp",
            "https://http2.mlstatic.com/D_Q_NP_756852-MLA90666079891_082025-F-tenis-para-mujer-adidas-duramo-rc2-w-correr-jr3236.webp",
            "https://http2.mlstatic.com/D_Q_NP_746307-MLA90666079893_082025-F-tenis-para-mujer-adidas-duramo-rc2-w-correr-jr3236.webp"
        ]
        },
    {
        id: 11,
        marca: "adidas",
        modelo: "Tenis Advantage Base adidas Court Lifestyle adidas",
        precio: 779,
        imagenes: [
           "https://http2.mlstatic.com/D_Q_NP_604025-MLA99876525747_112025-F.webp",
           "https://http2.mlstatic.com/D_Q_NP_872778-MLA51933788535_102022-F.webp",
           "https://http2.mlstatic.com/D_Q_NP_839060-MLA51933775678_102022-F.webp"
        ]
        },
    {
        id: 12,
        marca: "adidas",
        modelo: "Tenis adidas Casual Breaknet Mid Hombre Blanco Jr3571",
        precio: 825,
        imagenes: [
            "https://http2.mlstatic.com/D_Q_NP_757581-MLM90372232960_082025-F-tenis-adidas-casual-breaknet-mid-hombre-blanco-jr3571.webp",
            "https://http2.mlstatic.com/D_Q_NP_856068-MLM90372232948_082025-F-tenis-adidas-casual-breaknet-mid-hombre-blanco-jr3571.webp",
            "https://http2.mlstatic.com/D_Q_NP_601049-MLM90372232956_082025-F-tenis-adidas-casual-breaknet-mid-hombre-blanco-jr3571.webp"
        ]
    },
    {
        id: 13,
        marca: "puma",
        modelo: "Tenis Puma Electrify Nitro 3 Ff Running Correr Fitness 31000201",
        precio: 1249,
        imagenes: [
            "https://http2.mlstatic.com/D_Q_NP_887318-MLM89781271015_082025-F-tenis-puma-electrify-nitro-3-ff-running-correr-fitness-31000201.webp",
            "https://http2.mlstatic.com/D_Q_NP_846171-MLM89781270925_082025-F-tenis-puma-electrify-nitro-3-ff-running-correr-fitness-31000201.webp",
            "https://http2.mlstatic.com/D_Q_NP_969546-MLM89781389661_082025-F-tenis-puma-electrify-nitro-3-ff-running-correr-fitness-31000201.webp"
        ]
        },
    {
        id: 14,
        marca: "puma",
        modelo: "Tenis Puma Vis2k Unisex Deportivo 39231814",
        precio: 1297,
        imagenes: [
            "https://http2.mlstatic.com/D_Q_NP_983861-MLM98528023988_112025-F-tenis-puma-vis2k-unisex-deportivo-39231814.webp",
            "https://http2.mlstatic.com/D_Q_NP_958546-MLM98528023984_112025-F-tenis-puma-vis2k-unisex-deportivo-39231814.webp",
            "https://http2.mlstatic.com/D_Q_NP_900846-MLM98528023986_112025-F-tenis-puma-vis2k-unisex-deportivo-39231814.webp"
        ]
        },
    {
        id: 15,
        marca: "puma",
        modelo: "Tenis Puma Court Classic Vulc Rojo Calzado Urbano",
        precio: 1163,
        imagenes: [
            "https://http2.mlstatic.com/D_Q_NP_605454-MLM97515644600_112025-F-tenis-puma-court-classic-vulc-rojo-calzado-urbano.webp",
            "https://http2.mlstatic.com/D_Q_NP_669183-MLM97979751599_112025-F-tenis-puma-court-classic-vulc-rojo-calzado-urbano.webp",
            "https://http2.mlstatic.com/D_Q_NP_894142-MLM97979443791_112025-F-tenis-puma-court-classic-vulc-rojo-calzado-urbano.webp"
        ]
        },
    {
        id: 16,
        marca: "puma",
        modelo: "Tenis Puma Court Classic Vulc Mid Fs Mujer Blanco Y Negro",
        precio: 1039,
        imagenes: [
            "https://http2.mlstatic.com/D_Q_NP_887326-MLA84971016807_052025-F.webp",
            "https://http2.mlstatic.com/D_Q_NP_741289-MLA84971016801_052025-F.webp",
            "https://http2.mlstatic.com/D_Q_NP_877685-MLA84971016797_052025-F.webp"
        ]
        },
    {
        id: 17,
        marca: "puma",
        modelo: "Tenis Puma Court Classic Vulc Mid Fs Sl Unisex Negro",
        precio: 969,
        imagenes: [
            "https://http2.mlstatic.com/D_Q_NP_607558-MLM84513384315_052025-F-tenis-puma-court-classic-vulc-mid-fs-sl-unisex-negro.webp",
            "https://http2.mlstatic.com/D_Q_NP_781624-MLM84514096959_052025-F-tenis-puma-court-classic-vulc-mid-fs-sl-unisex-negro.webp",
            "https://http2.mlstatic.com/D_Q_NP_853891-MLM84513940037_052025-F-tenis-puma-court-classic-vulc-mid-fs-sl-unisex-negro.webp"
        ]
        },
    {
        id: 18,
        marca: "puma",
        modelo: "Tenis Puma Mujer Court Classic Vulc Fs Azul Casual",
        precio: 998,
        imagenes: [
            "https://http2.mlstatic.com/D_Q_NP_828837-MLM99897722878_122025-F.webp",
            "https://http2.mlstatic.com/D_Q_NP_858637-MLM99897722876_122025-F.webp",
            "https://http2.mlstatic.com/D_Q_NP_836975-MLM99897722882_122025-F.webp"
        ]
    }
];

// Objeto para llevar la cuenta de en qué foto va cada producto
const estadoCarrusel = {};

const contenedorCatalogo = document.getElementById('catalogo-productos');

// Función para pintar los productos
function renderizarProductos(productos) {
    contenedorCatalogo.innerHTML = '';

    productos.forEach(producto => {
        // Al cargar, decimos que cada producto empieza en su foto 0 (la primera)
        estadoCarrusel[producto.id] = 0;

        const tarjetaHTML = `
            <a href="#" class="product-card" data-marca="${producto.marca}">
                
                <div class="carousel-container">
                    <button class="carousel-btn prev" onclick="cambiarFoto(${producto.id}, -1, event)">&#10094;</button>
                    
                    <img src="${producto.imagenes[0]}" alt="${producto.modelo}" class="product-image" id="img-${producto.id}">
                    
                    <button class="carousel-btn next" onclick="cambiarFoto(${producto.id}, 1, event)">&#10095;</button>
                </div>

                <div class="product-info">
                    <h3 class="product-price">$ ${producto.precio.toLocaleString('es-MX')}</h3>
                    <p class="free-shipping">Envío gratis</p>
                    <h4 class="product-title">${producto.modelo}</h4>
                </div>
            </a>
        `;
        
        contenedorCatalogo.innerHTML += tarjetaHTML;
    });
}

// Función global para cambiar la foto al hacer clic
window.cambiarFoto = function(idProducto, direccion, evento) {
    // Evita que al dar clic en la flecha, la página salte hacia arriba o abra un link
    evento.preventDefault(); 

    // Buscamos el producto correspondiente
    const producto = baseDatosTenis.find(p => p.id === idProducto);
    
    // Calculamos la nueva foto
    let indiceActual = estadoCarrusel[idProducto];
    indiceActual = indiceActual + direccion;

    // Lógica para que el carrusel sea infinito (si pasa de la última, vuelve a la primera)
    if (indiceActual >= producto.imagenes.length) {
        indiceActual = 0;
    } else if (indiceActual < 0) {
        indiceActual = producto.imagenes.length - 1;
    }

    // Guardamos el nuevo índice
    estadoCarrusel[idProducto] = indiceActual;

    // Cambiamos el link de la imagen en el HTML
    const imagenElemento = document.getElementById(`img-${idProducto}`);
    imagenElemento.src = producto.imagenes[indiceActual];
};

// Arrancamos el programa
renderizarProductos(baseDatosTenis);
// --- LÓGICA DE MULTIMARCA Y COLORES ---

// 1. Diccionario de colores para cada marca
// 1. Diccionario de colores para cada marca
const estilosMarcas = {
    nike: {
        colorHeader: '#000000', 
        colorFondo: '#f4f4f4',  
        colorTextoLogo: '#ffffff' 
    },
    adidas: {
        colorHeader: '#0051ba', 
        colorFondo: '#e8f0fe',  
        colorTextoLogo: '#ffffff'
    },
    puma: {
        colorHeader: '#e00000', 
        colorFondo: '#fde8e8',  
        colorTextoLogo: '#ffffff'
    },
    inicio: {
        colorHeader: '#000000', // <-- Aquí matamos el amarillo y ponemos negro
        colorFondo: '#ebebeb',
        colorTextoLogo: '#ffffff' // <-- Cambiamos el logo a blanco para que se lea en el negro
    }
};

// 2. Función que se ejecuta al hacer clic en una marca
function irAMarca(marcaSeleccionada) {
    // A. Ocultar menú de marcas y mostrar catálogo
    document.getElementById('pantalla-marcas').style.display = 'none';
    document.getElementById('pantalla-catalogo').style.display = 'grid'; // 'grid' porque así lo diseñamos en CSS
    document.getElementById('btn-volver').style.display = 'block';

    // B. Cambiar los colores de la página (Variables CSS)
    const root = document.documentElement;
    const estilo = estilosMarcas[marcaSeleccionada];
    
    root.style.setProperty('--amarillo-meli', estilo.colorHeader);
    root.style.setProperty('--fondo-gris', estilo.colorFondo);
    document.querySelector('.logo').style.color = estilo.colorTextoLogo;

    // C. Filtrar la base de datos para mostrar SOLO los tenis de esa marca
    const tenisFiltrados = baseDatosTenis.filter(producto => producto.marca === marcaSeleccionada);
    
    // Volvemos a usar la función que ya tenías para pintar las tarjetas, pero solo con los filtrados
    renderizarProductos(tenisFiltrados);
}

// 3. Función para regresar al menú principal
// 3. Función para regresar al menú principal
window.volverAlInicio = function() {
    // A. Mostrar menú (COMO FLEX, NO COMO BLOCK), ocultar catálogo
    document.getElementById('pantalla-marcas').style.display = 'flex'; // <--- ¡AQUÍ ESTÁ LA MAGIA!
    document.getElementById('pantalla-catalogo').style.display = 'none';
    document.getElementById('btn-volver').style.display = 'none';

    // B. Restaurar colores originales
    const root = document.documentElement;
    const estilo = estilosMarcas.inicio;
    
    root.style.setProperty('--negro', estilo.colorHeader);
    root.style.setProperty('--fondo-gris', estilo.colorFondo);
    document.querySelector('.logo').style.color = estilo.colorTextoLogo;
};