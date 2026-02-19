
const baseDatosTenis = [
    {
        id: 1,
        marca: "nike",
        modelo: "Tenis Nike Air Max Blancos",
        precio: 2199,
        imagen: "https://via.placeholder.com/220x220/ffffff/999999?text=Nike+Air+Max"
    },
    {
        id: 2,
        marca: "nike",
        modelo: "Tenis Nike Air Force 1 Clásicos",
        precio: 1899,
        imagen: "https://via.placeholder.com/220x220/ffffff/999999?text=Nike+Air+Force"
    },
    {
        id: 3,
        marca: "adidas",
        modelo: "Tenis Adidas Superstar",
        precio: 1599,
        imagen: "https://via.placeholder.com/220x220/ffffff/999999?text=Adidas+Superstar"
    },
    {
        id: 4,
        marca: "vans",
        modelo: "Tenis Vans Old Skool Negros",
        precio: 1099,
        imagen: "https://via.placeholder.com/220x220/ffffff/999999?text=Vans+Old+Skool"
    }
];


const contenedorCatalogo = document.getElementById('catalogo-productos');


function renderizarProductos(productos) {
  
    contenedorCatalogo.innerHTML = '';

    
    productos.forEach(producto => {
     
        const tarjetaHTML = `
            <a href="#" class="product-card" data-marca="${producto.marca}">
                <img src="${producto.imagen}" alt="${producto.modelo}" class="product-image">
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


renderizarProductos(baseDatosTenis);