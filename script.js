
const botonesFiltro = document.querySelectorAll('.filtro-marca');
const productos = document.querySelectorAll('.product-card');


botonesFiltro.forEach(boton => {
    boton.addEventListener('click', () => {
        
  
        const marcaSeleccionada = boton.getAttribute('data-target');

      
        productos.forEach(producto => {
            const marcaProducto = producto.getAttribute('data-marca');

  
            if (marcaSeleccionada === 'todas' || marcaSeleccionada === marcaProducto) {
                producto.style.display = 'flex'; 
            } else {
                producto.style.display = 'none'; 
            }
        });
    });
});