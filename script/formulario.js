
console.log("Cargando validación del formulario...");

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  const msg = document.getElementById("form-message");
  if (!form) return;

  form.addEventListener("submit", e => {
    e.preventDefault();

    const nombre = form.nombre.value.trim();
    const email = form.email.value.trim();
    const telefono = form.telefono.value.trim();
    const mensaje = form.mensaje.value.trim();

    if (!nombre || !email || !telefono || !mensaje) {
      msg.textContent = "Por favor completa todos los campos.";
      msg.className = "form-message error";
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      msg.textContent = "Por favor ingresa un correo válido.";
      msg.className = "form-message error";
      return;
    }
    msg.textContent = "✅ Mensaje enviado correctamente. ¡Gracias por contactarnos!";
    msg.className = "form-message success";
    form.reset();
  });
});
