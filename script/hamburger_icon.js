
console.log("Cargando Hamburger-icon...");

(function () {
  const MAIN_OBJ = {
    init: function () { this.eventhandlers(); },
    eventhandlers: function () {
      const icon = document.querySelector(".hamburger_icon");
      const menu = document.querySelector(".menu-container");
      if (!icon || !menu) return;
      icon.addEventListener("click", function () {
        menu.classList.toggle("menu-open");
      });
    },
  };
  MAIN_OBJ.init();
})();
