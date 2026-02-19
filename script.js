// 1. Nuestra base de datos simulada (ahora con múltiples imágenes por producto)
const baseDatosTenis = [
    {
        id: 1,
        marca: "nike",
        modelo: "Nike Free Metcon 5",
        precio: 2609,
        // Nota como ahora es un arreglo de varias fotos
        imagenes: [
            "https://via.placeholder.com/300x300/ffffff/999999?text=Metcon+Foto+1",
            "https://via.placeholder.com/300x300/ffffff/999999?text=Metcon+Foto+2",
            "https://via.placeholder.com/300x300/ffffff/999999?text=Metcon+Foto+3"
        ]
    },
    {
        id: 2,
        marca: "nike",
        modelo: "Tenis Nike Air Reax 8 Tr",
        precio: 2099,
        imagenes: [
            "https://via.placeholder.com/300x300/ffffff/999999?text=Reax+Foto+1",
            "https://via.placeholder.com/300x300/ffffff/999999?text=Reax+Foto+2"
        ]
    },
    {
        id: 3,
        marca: "puma",
        modelo: "Tenis Puma Court Classic",
        precio: 1039,
        imagenes: [
            "https://via.placeholder.com/300x300/ffffff/999999?text=Puma+Foto+1",
            "https://via.placeholder.com/300x300/ffffff/999999?text=Puma+Foto+2",
            "https://via.placeholder.com/300x300/ffffff/999999?text=Puma+Foto+3"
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
const estilosMarcas = {
    nike: {
        colorHeader: '#000000', // Encabezado negro
        colorFondo: '#f4f4f4',  // Fondo gris muy claro
        colorTextoLogo: '#ffffff' // Letras blancas
    },
    adidas: {
        colorHeader: '#0051ba', // Encabezado azul Adidas
        colorFondo: '#e8f0fe',  // Fondo azul muy clarito
        colorTextoLogo: '#ffffff'
    },
    puma: {
        colorHeader: '#e00000', // Encabezado rojo Puma
        colorFondo: '#fde8e8',  // Fondo rojo muy clarito
        colorTextoLogo: '#ffffff'
    },
    inicio: {
        colorHeader: '#ffe600', // Amarillo Mercado Libre original
        colorFondo: '#ebebeb',
        colorTextoLogo: '#2d3277'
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
window.volverAlInicio = function() {
    // A. Mostrar menú, ocultar catálogo
    document.getElementById('pantalla-marcas').style.display = 'block';
    document.getElementById('pantalla-catalogo').style.display = 'none';
    document.getElementById('btn-volver').style.display = 'none';

    // B. Restaurar colores originales
    const root = document.documentElement;
    const estilo = estilosMarcas.inicio;
    
    root.style.setProperty('--amarillo-meli', estilo.colorHeader);
    root.style.setProperty('--fondo-gris', estilo.colorFondo);
    document.querySelector('.logo').style.color = estilo.colorTextoLogo;
};