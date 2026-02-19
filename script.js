const boton = document.getElementById("boton");
const mensaje = document.getElementById("mensaje");

boton.addEventListener("click", function() {
    document.body.style.background = "linear-gradient(135deg, #ff758c, #ff7eb3)";
    mensaje.textContent = "¡Modo creativo activado! 🎨✨";
});