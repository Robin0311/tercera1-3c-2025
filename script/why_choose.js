console.log("Activando sección Why Choose Us...");

document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.getElementById("toggle-why");
    const container = document.getElementById("why-container");

    if (!toggle || !container) return;

    toggle.addEventListener("click", () => {
        container.classList.toggle("open");
    });
});
