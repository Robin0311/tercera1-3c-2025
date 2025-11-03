console.log("Activando Why Choose Us...");

document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("toggle-accordion");
  const accordion = document.getElementById("accordion-container");

  if (!toggleBtn || !accordion) return;

  toggleBtn.addEventListener("click", () => {
    accordion.classList.toggle("open");
  });
});
