
console.log("Cargando Carousel...");

const dataCarousel = [
  "./img/handyman1.jpg",
  "./img/handyman2.jpg",
  "./img/handyman3.jpg",
  "./img/painting.jpg",
  "./img/plumbing.jpg",
  "./img/tools.jpg"
];

(function () {
  const CAROUSEL = {
    index: 0,
    init: function () {
      this.insertImages();
      this.start();
    },
    insertImages: function () {
      const container = document.querySelector(".carousel-container");
      if (!container) return;
      dataCarousel.forEach((src, i) => {
        const img = document.createElement("img");
        img.src = src;
        img.alt = "Handyman banner " + (i+1);
        img.className = i === 0 ? "active" : "";
        container.appendChild(img);
      });
    },
    start: function () {
      const imgs = document.querySelectorAll(".carousel-container img");
      if (!imgs.length) return;
      setInterval(() => {
        imgs[this.index].classList.remove("active");
        let newIndex;
        do {
          newIndex = Math.floor(Math.random() * imgs.length);
        } while (newIndex === this.index);

        this.index = newIndex;
        imgs[this.index].classList.add("active");
      }, 4000);
    }
  };
  CAROUSEL.init();
})();
