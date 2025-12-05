// --- CARRITO DE COMPRAS ---
const btnCarrito = document.getElementById("btnCarrito");
const carritoDropdown = document.getElementById("carritoDropdown");
const contador = document.getElementById("contador");
const totalSpan = document.getElementById("total");
const btnsAgregar = document.querySelectorAll(".btn-agregar");

let carrito = {};

// Toggle Dropdown
btnCarrito.addEventListener("click", function (e) {
    e.preventDefault();
    carritoDropdown.classList.toggle("visible");
});

// Función para actualizar carrito en UI
function actualizarCarritoUI() {
    // Limpiar contenido previo (excepto el header y el total)
    // Para simplificar, reconstruimos el HTML interno del dropdown
    let totalPrecio = 0;
    let totalItems = 0;
    let itemsHTML = '';

    for (const [nombre, producto] of Object.entries(carrito)) {
        totalPrecio += producto.precio * producto.cantidad;
        totalItems += producto.cantidad;
        itemsHTML += `
            <p>
                <span>${producto.cantidad}x ${nombre}</span>
                <span>$${(producto.precio * producto.cantidad).toLocaleString()}</span>
            </p>
        `;
    }

    contador.textContent = totalItems;
    totalSpan.textContent = totalPrecio.toLocaleString();

    // Reconstruir el dropdown manteniendo el botón de vaciar
    carritoDropdown.innerHTML = `
        <h3>🛍️ Mi Carrito</h3>
        ${itemsHTML}
        <p style="border-top: 1px solid #eee; margin-top: 10px; padding-top: 5px; font-weight: bold;">
            Total: <span>$${totalPrecio.toLocaleString()} COP</span>
        </p>
        <button id="btnComprarCarrito" onclick="abrirModalPago()">Comprar Ahora 💖</button>
        <button id="vaciarCarritoDynamic">Vaciar Carrito</button>
    `;

    // Re-asignar evento al nuevo botón vaciar
    const btnVaciar = document.getElementById('vaciarCarritoDynamic');
    if (btnVaciar) {
        btnVaciar.addEventListener('click', () => {
            carrito = {};
            actualizarCarritoUI();
            document.querySelectorAll('.producto').forEach(p => p.classList.remove('seleccionado'));
        });
    }
}

// Función agregar producto
function agregarProducto(nombre, precio) {
    if (carrito[nombre]) {
        carrito[nombre].cantidad++;
    } else {
        carrito[nombre] = {
            precio: precio,
            cantidad: 1
        };
    }
    actualizarCarritoUI();
}

// Asignar evento a todos los botones
btnsAgregar.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation(); // Evitar que el click en el botón seleccione la carta
        const tarjeta = e.target.closest('.producto');
        const nombre = tarjeta.querySelector('h3').textContent;
        // Extraer precio del texto "Precio: $25.000 COP" -> 25000
        const precioTexto = tarjeta.querySelector('p').textContent;
        const precio = parseInt(precioTexto.replace(/[^0-9]/g, ''), 10);

        agregarProducto(nombre, precio);

        // Feedback visual en el botón
        const originalText = btn.textContent;
        btn.textContent = "¡Agregado!";
        btn.style.backgroundColor = "#4CAF50";
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.backgroundColor = "";
        }, 1500);
    });
});

// --- INTERACCIÓN DE CARTAS (SELECCIÓN) ---
const tarjetas = document.querySelectorAll('.producto');
tarjetas.forEach(tarjeta => {
    tarjeta.addEventListener('click', () => {
        // Opción 2: Toggle (puedes seleccionar varias)
        tarjeta.classList.toggle('seleccionado');
    });
});


// --- HAMBURGUESA MENU ---
const hamburguesa = document.getElementById('hamburguesa');
const navLinks = document.getElementById('nav-links');

if (hamburguesa) {
    hamburguesa.addEventListener('click', () => {
        hamburguesa.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
}

// --- CARRUSEL AUTOMÁTICO ---
document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.carrusel-fondo .slide');
    if (slides.length > 0) {
        let index = 0;
        slides[index].classList.add('activo'); // PRIMERA IMAGEN

        setInterval(() => {
            slides[index].classList.remove('activo');
            index = (index + 1) % slides.length;
            slides[index].classList.add('activo');
        }, 5000); // cambia cada 5 segundos
    }
});

// --- MODAL DE DOMICILIO ---
const modal = document.getElementById("modalDomicilio");
const btnDomicilio = document.getElementById("btnDomicilio");
const spanClose = document.getElementsByClassName("close")[0];
const formDomicilio = document.getElementById("formDomicilio");

if (btnDomicilio) {
    btnDomicilio.onclick = function () {
        modal.style.display = "block";
    }
}

if (spanClose) {
    spanClose.onclick = function () {
        modal.style.display = "none";
    }
}

window.onclick = function (event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

if (formDomicilio) {
    formDomicilio.onsubmit = function (e) {
        e.preventDefault();
        const ciudad = document.getElementById("ciudad").value;
        const direccion = document.getElementById("direccion").value;
        const telefono = document.getElementById("telefono").value;

        alert(`¡Domicilio Confirmado! 🛵\n\nEnviaremos tu pedido a:\nCiudad: ${ciudad}\nDirección: ${direccion}\nTeléfono: ${telefono}\n\n¡Gracias por tu compra! 💖`);
        modal.style.display = "none";
        formDomicilio.reset();
    }
}

// --- ANIMACIONES DE SCROLL ---
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

document.querySelectorAll('.productos').forEach(section => {
    observer.observe(section);
});
