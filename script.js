let carrito = JSON.parse(sessionStorage.getItem("carrito")) || [];

function guardarCarrito() {
sessionStorage.setItem("carrito", JSON.stringify(carrito));
}

function agregar(nombre, precio) {

let existe = carrito.find(p => p.nombre === nombre);

if (existe) {
existe.cantidad++;
} else {
carrito.push({
nombre: nombre,
precio: precio,
cantidad: 1
});
}

guardarCarrito();
mostrarCarrito();
}

function mostrarCarrito() {

let contenedor = document.getElementById("carrito");

if (carrito.length === 0) {
contenedor.innerHTML = "<p>Carrito vacío</p>";
return;
}

let html = "";
let total = 0;

carrito.forEach(producto => {

let subtotal = producto.precio * producto.cantidad;
total += subtotal;

html += `
<p>
${producto.nombre} - $${producto.precio} x ${producto.cantidad}
</p>
`;

});

html += `<h3>Total: $${total}</h3>`;

contenedor.innerHTML = html;
}

function comprar(e) {
e.preventDefault();

let correo = document.getElementById("correo").value;
let telefono = document.getElementById("telefono").value;

if (!correo.includes("@")) {
alert("Correo inválido");
return;
}

if (isNaN(telefono)) {
alert("Teléfono inválido");
return;
}

sessionStorage.clear();
carrito = [];

document.body.innerHTML = `
<h1>🎉 Gracias por tu compra</h1>
<p>Tu pedido fue realizado con éxito.</p>
<p>SportyStyle agradece tu preferencia 💖</p>
`;
}

/* =======================
   AUTH0
======================= */

let auth0Client = null;

window.onload = async function () {

auth0Client = await auth0.createAuth0Client({
domain: "dev-djbdfqhf0auf51gz.us.auth0.com",
clientId: "et3OUmbZfiElmfMw86QoZdUVXsPU9wuJ",
authorizationParams: {
redirect_uri: window.location.origin
}
});

if (
window.location.search.includes("code=") &&
window.location.search.includes("state=")
) {
await auth0Client.handleRedirectCallback();
window.history.replaceState({}, document.title, "/");
}

const autenticado = await auth0Client.isAuthenticated();

if (autenticado) {
const user = await auth0Client.getUser();

document.getElementById("usuario").innerText =
"Bienvenida " + user.name + " 💖";
}

mostrarCarrito();
};

async function login() {
await auth0Client.loginWithRedirect();
}

async function logout() {

sessionStorage.clear();
carrito = [];
mostrarCarrito();

auth0Client.logout({
logoutParams: {
returnTo: window.location.origin
}
});
}