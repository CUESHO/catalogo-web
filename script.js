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