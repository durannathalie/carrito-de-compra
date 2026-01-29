let productos = [];
const nameInput = document.getElementById('Nombre');
const priceInput = document.getElementById('Precio');

function agregarProducto() {
    const nombre = nameInput.value.trim();
    const precio = parseFloat(priceInput.value);

    let item = { nombre: nombre, precio: precio };
    productos.push(item);
    console.log(productos);

    mostrarProductos()
    nameInput.value = '';
    priceInput.value = '';
}

function mostrarProductos() {
    const listaProductos = document.getElementById('lista-productos');
    listaProductos.innerHTML = ''; 
    productos.forEach((producto, index) => {
        const li = document.createElement('li');
        li.textContent = `Cantidad ${index + 1}: ${producto.nombre} - $${producto.precio.toFixed(2)}`;
        listaProductos.appendChild(li);
    });
}



  