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
// --- RENDERIZADO Y CARRUSEL ---
const estadoCarrusel = {};
const contenedorCatalogo = document.getElementById('catalogo-productos');

function renderizarProductos(productos) {
    contenedorCatalogo.innerHTML = '';

    if(productos.length === 0) {
        contenedorCatalogo.innerHTML = '<h2>No se encontraron tenis con esa búsqueda.</h2>';
        return;
    }

    productos.forEach(producto => {
        estadoCarrusel[producto.id] = 0;

        const tarjetaHTML = `
            <div class="product-card" data-marca="${producto.marca}">
                <div class="carousel-container">
                    <button class="carousel-btn prev" onclick="cambiarFoto(${producto.id}, -1, event)">&#10094;</button>
                    <img src="${producto.imagenes[0]}" alt="${producto.modelo}" class="product-image" id="img-${producto.id}">
                    <button class="carousel-btn next" onclick="cambiarFoto(${producto.id}, 1, event)">&#10095;</button>
                </div>

                <div class="product-info">
                    <h3 class="product-price">$ ${producto.precio.toLocaleString('es-MX')}</h3>
                    <p class="free-shipping">Envío gratis</p>
                    <h4 class="product-title">${producto.modelo}</h4>
                    
                    <select id="talla-${producto.id}" class="selector-talla" onclick="event.stopPropagation()">
                        <option value="25.0">25.0 MX</option>
                        <option value="26.0">26.0 MX</option>
                        <option value="27.0">27.0 MX</option>
                        <option value="28.0">28.0 MX</option>
                        <option value="29.0">29.0 MX</option>
                    </select>

                    <button class="btn-agregar" onclick="agregarAlCarrito(${producto.id}, event)">Agregar al carrito</button>
                </div>
            </div>
        `;
        contenedorCatalogo.innerHTML += tarjetaHTML;
    });
}

window.cambiarFoto = function(idProducto, direccion, evento) {
    evento.preventDefault(); 
    evento.stopPropagation();
    const producto = baseDatosTenis.find(p => p.id === idProducto);
    let indiceActual = estadoCarrusel[idProducto] + direccion;

    if (indiceActual >= producto.imagenes.length) indiceActual = 0;
    else if (indiceActual < 0) indiceActual = producto.imagenes.length - 1;

    estadoCarrusel[idProducto] = indiceActual;
    document.getElementById(`img-${idProducto}`).src = producto.imagenes[indiceActual];
};

// --- MULTIMARCA Y COLORES ---
const estilosMarcas = {
    nike: { 
        colorHeader: '#000000', 
        colorFondo: '#111111', 
        imagenFondo: "url('https://imgs.search.brave.com/yTsB3gQkZQUZm1Z2K-0NFzCShZ4AVfqvS3B5uHfSudg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMudW5zcGxhc2gu/Y29tL3Bob3RvLTE2/OTg2NTMyMjM1OTAt/YTgxNTEzZjk1ZjRm/P2ZtPWpwZyZxPTYw/Jnc9MzAwMCZpeGxp/Yj1yYi00LjEuMCZp/eGlkPU0zd3hNakEz/ZkRCOE1IeHpaV0Z5/WTJoOE1UTjhmR0Z1/ZFc1amFXOGxNakJr/WlNVeU1HNXBhMlY4/Wlc1OE1IeDhNSHg4/ZkRBPQ')", // <--- IMAGEN DE FONDO NIKE
        colorTextoLogo: '#ffffff' 
    },
    adidas: { 
        colorHeader: '#068a6d', 
        colorFondo: '#c7c8c9',
        imagenFondo: "url('https://imgs.search.brave.com/FerzTuE1LcsqDvq-3u5p3CDqdMztLbD9t7NGzGHj4o4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9hZGlk/YXMtbG9nby1pY29u/LXBhcGVyLXRleHR1/cmUtc3RhbXAtYWct/Z2VybWFuLW11bHRp/bmF0aW9uYWwtY29y/cG9yYXRpb24tZm91/bmRlZC1oZWFkcXVh/cnRlcmVkLWhlcnpv/Z2VuYXVyYWNoLWdl/cm1hbnktMjA1Njg1/NTM1LmpwZw')",
        colorTextoLogo: '#ffffff' 
    },
    puma: { 
        colorHeader: '#8f0404', 
        colorFondo: '#8a8a8a',
        imagenFondo: "url('https://imgs.search.brave.com/faqnQuwOVou_hyLMMtBVqQzsrwo0RjWLvSWePPqjMYE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9sb2dv/dGlwby1kZWwtcHVt/YS0zMTM1ODE0MC5q/cGc')",
        colorTextoLogo: '#ffffff' 
    },
    inicio: { 
        colorHeader: '#000000', 
        colorFondo: '#ebebeb',
        imagenFondo: "none", // El menú de inicio no lleva imagen, solo el tríptico
        colorTextoLogo: '#ffffff' 
    }
};

window.irAMarca = function(marcaSeleccionada) {
    document.getElementById('pantalla-marcas').style.display = 'none';
    document.getElementById('pantalla-catalogo').style.display = 'grid'; 
    document.getElementById('btn-volver').style.display = 'block';

    const root = document.documentElement;
    const estilo = estilosMarcas[marcaSeleccionada] || estilosMarcas.inicio;
    
    root.style.setProperty('--amarillo-meli', estilo.colorHeader);
    root.style.setProperty('--fondo-gris', estilo.colorFondo);
    // Le inyectamos la imagen al CSS
    root.style.setProperty('--imagen-fondo', estilo.imagenFondo);
    document.querySelector('.logo').style.color = estilo.colorTextoLogo;

    const tenisFiltrados = baseDatosTenis.filter(producto => producto.marca === marcaSeleccionada);
    renderizarProductos(tenisFiltrados);
};

window.volverAlInicio = function() {
    document.getElementById('pantalla-marcas').style.display = 'flex';
    document.getElementById('pantalla-catalogo').style.display = 'none';
    document.getElementById('btn-volver').style.display = 'none';
    document.getElementById('buscador-input').value = ''; 

    const root = document.documentElement;
    const estilo = estilosMarcas.inicio;
    
    root.style.setProperty('--amarillo-meli', estilo.colorHeader);
    root.style.setProperty('--fondo-gris', estilo.colorFondo);
    // Limpiamos la imagen al volver al inicio
    root.style.setProperty('--imagen-fondo', estilo.imagenFondo);
    document.querySelector('.logo').style.color = estilo.colorTextoLogo;
};
// --- BARRA DE BÚSQUEDA ---
const inputBuscador = document.getElementById('buscador-input');

inputBuscador.addEventListener('input', (evento) => {
    const textoBusqueda = evento.target.value.toLowerCase();
    
    // Si escribe algo, ocultamos el inicio y mostramos catálogo
    if (textoBusqueda.length > 0) {
        document.getElementById('pantalla-marcas').style.display = 'none';
        document.getElementById('pantalla-catalogo').style.display = 'grid';
        document.getElementById('btn-volver').style.display = 'block';

        const tenisFiltrados = baseDatosTenis.filter(producto => 
            producto.modelo.toLowerCase().includes(textoBusqueda) || 
            producto.marca.toLowerCase().includes(textoBusqueda)
        );
        renderizarProductos(tenisFiltrados);
    } else {
        // Si borra el texto, lo regresamos al inicio
        volverAlInicio();
    }
});


// --- LÓGICA DEL CARRITO DE COMPRAS ---
let carrito = [];

window.toggleCarrito = function() {
    document.getElementById('carrito-modal').classList.toggle('carrito-visible');
};

window.agregarAlCarrito = function(idProducto, evento) {
    evento.preventDefault(); 
    evento.stopPropagation();
    
    const tallaSeleccionada = document.getElementById(`talla-${idProducto}`).value;
    const producto = baseDatosTenis.find(p => p.id === idProducto);
    const itemExistente = carrito.find(item => item.id === idProducto && item.talla === tallaSeleccionada);

    if (itemExistente) {
        itemExistente.cantidad += 1; 
    } else {
        carrito.push({
            id: producto.id,
            modelo: producto.modelo,
            precio: producto.precio,
            imagen: producto.imagenes[0],
            talla: tallaSeleccionada,
            cantidad: 1
        });
    }
    
    actualizarCarritoUI();
    
    const boton = evento.target;
    boton.innerText = "¡Agregado!";
    boton.style.backgroundColor = "#00a650";
    setTimeout(() => {
        boton.innerText = "Agregar al carrito";
        boton.style.backgroundColor = "var(--azul-link)";
    }, 1000);
};

window.modificarCantidad = function(idProducto, talla, cambio) {
    const item = carrito.find(i => i.id === idProducto && i.talla === talla);
    
    if (item) {
        item.cantidad += cambio;
        if (item.cantidad <= 0) {
            carrito = carrito.filter(i => !(i.id === idProducto && i.talla === talla));
        }
    }
    actualizarCarritoUI();
};

function actualizarCarritoUI() {
    const contenedorItems = document.getElementById('carrito-items');
    contenedorItems.innerHTML = ''; 
    
    let precioTotal = 0;
    let totalItems = 0;

    carrito.forEach(item => {
        precioTotal += item.precio * item.cantidad;
        totalItems += item.cantidad;

        contenedorItems.innerHTML += `
            <div class="carrito-item">
                <img src="${item.imagen}" style="width: 60px; height: 60px; object-fit: contain;">
                <div class="carrito-item-info">
                    <h4>${item.modelo}</h4>
                    <p>Talla: ${item.talla} MX</p>
                    <p><strong>$${(item.precio * item.cantidad).toLocaleString('es-MX')}</strong></p>
                    <div class="controles-cantidad">
                        <button onclick="modificarCantidad(${item.id}, '${item.talla}', -1)">-</button>
                        <span>${item.cantidad}</span>
                        <button onclick="modificarCantidad(${item.id}, '${item.talla}', 1)">+</button>
                    </div>
                </div>
            </div>
        `;
    });

    document.getElementById('cart-count').innerText = totalItems;
    document.getElementById('carrito-total-precio').innerText = precioTotal.toLocaleString('es-MX');
}