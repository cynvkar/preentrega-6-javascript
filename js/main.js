// PREENTREGA 6 - OK LENCERÍA

// Clase que representa un producto
class Producto {
    constructor(id, nombre, precio, stock) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
    }

    // Descuenta del stock la cantidad vendida
    vender(cantidad) {
        this.stock = this.stock - cantidad;
    }
}


// Creación de objetos mediante la palabra new
const producto1 = new Producto(1, "Corpiño", 18500, 10);
const producto2 = new Producto(2, "Body", 25000, 8);
const producto3 = new Producto(3, "Pijama", 32000, 5);


// Array que contiene los objetos
const productos = [
    producto1,
    producto2,
    producto3
];


// Recorre y muestra los productos
function mostrarProductos() {
    for (const item of productos) {
        alert(
            "ID: " + item.id +
            "\nNombre: " + item.nombre +
            "\nPrecio: $" + item.precio +
            "\nStock: " + item.stock
        );
    }
}


// Busca un producto por su nombre
function buscarProducto(nombreBuscado) {
    
    return productos.find((producto) =>{
        return producto.nombre.toLowerCase() === nombreBuscado;
    });
}


// Menú del simulador
const opcion = prompt(
    "Bienvenido a OK Lencería\n\n" +
    "1 - Ver productos\n" +
    "2 - Buscar producto\n" +
    "3 - Agregar producto\n" +
    "4 - Vender producto\n" +
    "5 - Modificar producto\n" +
    "6 - Mostrar productos con stock\n" +
    "7 - Mostrar nombres de productos\n" +
    "8 - Salir "
);


// Opción 1: mostrar todos los productos
if (opcion === "1") {
    mostrarProductos();
}


// Opción 2: buscar un producto
if (opcion === "2") {
    const ingreso = prompt(
        "¿Qué producto desea buscar?"
    ).toLowerCase();

    const productoEncontrado = buscarProducto(ingreso);

    if (productoEncontrado) {
        alert(
            "Producto disponible" +
            "\nNombre: " + productoEncontrado.nombre +
            "\nPrecio: $" + productoEncontrado.precio +
            "\nStock: " + productoEncontrado.stock
        );
    } else {
        alert("Ese producto no existe.");
    }
}


// Opción 3: agregar un nuevo objeto Producto
if (opcion === "3") {
    const nombre = prompt(
        "Ingrese el nombre del nuevo producto"
    );

    const precio = parseInt(
        prompt("Ingrese el precio")
    );

    const stock = parseInt(
        prompt("Ingrese el stock")
    );

    const nuevoId = productos.length + 1;

    const nuevoProducto = new Producto(
        nuevoId,
        nombre,
        precio,
        stock
    );

    productos.push(nuevoProducto);

    alert("Producto agregado correctamente.");

    console.log(nuevoProducto);

    mostrarProductos();
}


// Opción 4: vender un producto
if (opcion === "4") {
    const ingreso = prompt(
        "Ingrese el producto que desea vender"
    ).toLowerCase();

    const productoEncontrado = buscarProducto(ingreso);

    if (productoEncontrado) {
        const cantidad = parseInt(
            prompt("Ingrese la cantidad que desea vender")
        );

        if (
            !isNaN(cantidad) &&
            cantidad > 0 &&
            cantidad <= productoEncontrado.stock
        ) {
            productoEncontrado.vender(cantidad);

            alert(
                "Venta realizada correctamente." +
                "\nStock restante: " +
                productoEncontrado.stock
            );

            console.log(productoEncontrado);
        } else {
            alert("Cantidad inválida o stock insuficiente.");
        }
    } else {
        alert("Ese producto no existe.");
    }
}


// Opción 5: modificar el nombre de un producto
if (opcion === "5") {
    const ingreso = prompt(
        "Ingrese el producto que desea modificar"
    ).toLowerCase();

    const productoEncontrado = buscarProducto(ingreso);

    if (productoEncontrado !== null) {
        const nuevoNombre = prompt(
            "Ingrese el nuevo nombre"
        );

        productoEncontrado.nombre = nuevoNombre;

        alert("Producto modificado correctamente.");

        console.log(productoEncontrado);

        mostrarProductos();
    } else {
        alert("Ese producto no existe.");
    }
}


 // Opcion 6: Mostrar productos con stock
if (opcion === "6") {

    const productosConStock = productos.filter((producto) => {
        return producto.stock > 0;
    });
    
    console.log(productosConStock);

    for (const producto of productosConStock) {
        alert(
            "Nombre: " + producto.nombre +
            "\nPrecio: $" + producto.precio + 
            "\nStock: " + producto.stock
        );
    }
}


//Opcion 7: Mostrar nombres de productos
if (opcion === "7") {
    const nombresProductos = productos.map((producto) => producto.nombre);

    console.log(nombresProductos);

    for (const nombre of nombresProductos) {
        alert(nombre);
    }
}


// Opción 8: salir
if (opcion === "8") {

    alert("¡Gracias por visitar OK Lencería!");
}


// Muestra los objetos en la consola
console.log(productos);