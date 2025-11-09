const loginOverlay  = document.getElementById("loginOverlay");
const btnLogin      = document.getElementById("btnLogin");
const cerrarLogin   = document.getElementById("cerrarLogin");
const entrarBtn     = document.getElementById("entrarBtn");
const contenido     = document.getElementById("contenido");
const iniciarAhora  = document.getElementById("iniciarAhora");

const usuarios = [
    { user: "admin", pass: "1234" },
    { user: "neon",  pass: "2025" }
];

btnLogin.addEventListener("click", () => loginOverlay.style.display = "flex");
iniciarAhora.addEventListener("click", () => loginOverlay.style.display = "flex");

cerrarLogin.addEventListener("click", () => loginOverlay.style.display = "none");

entrarBtn.addEventListener("click", () => {
    const usuario  = document.getElementById("usuario").value.trim();
    const password = document.getElementById("password").value.trim();

    const valido = usuarios.find(u => u.user === usuario && u.pass === password);

    if (valido) {
        loginOverlay.style.display = "none";
        contenido.style.display = "block";
        btnLogin.textContent = "Cerrar sesión";

        btnLogin.onclick = () => location.reload();

        alert(`✨ ¡Bienvenido, ${usuario}!`);
    } 
    else {
        alert("Usuario o contraseña incorrectos");
    }
});
