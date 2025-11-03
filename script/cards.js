
console.log("Cargando Cards...");

const dataCards = [
  {
    title: "Electrical Repairs",
    url_image: "./img/handyman1.jpg",
    desc: "We fix residential or commercial electrical issues with certified professionals.",
    cta: "Request Service",
    link: "./contacto.php"
  },
  {
    title: "Professional Plumbing",
    url_image: "./img/plumbing.jpg",
    desc: "We repair leaks, replace pipes, and improve water systems with a guarantee.",
    cta: "Request Service",
    link: "./contacto.php"
  },
  {
    title: "Remodeling",
    url_image: "./img/handyman2.jpg",
    desc: "Transform your home or business with high-quality finishes and modern designs.",
    cta: "Request Service",
    link: "./contacto.php"
  },
  {
    title: "Painting and Decoration",
    url_image: "./img/painting.jpg",
    desc: "Interior and exterior painting using durable and eco-friendly materials.",
    cta: "Request Service",
    link: "./contacto.php"
  },
  {
    title: "General Maintenance",
    url_image: "./img/tools.jpg",
    desc: "Preventive and corrective maintenance plans tailored to your needs.",
    cta: "Request Service",
    link: "./contacto.php"
  },
  {
    title: "Furniture Installation",
    url_image: "./img/handyman3.jpg",
    desc: "Assembly and mounting of furniture, shelves, and cabinets with professional precision.",
    cta: "Request Service",
    link: "./contacto.php"
  }
];

(function () {
  let CARD = {
    init: function() { this.insertData(); },
    insertData: function() {
      const list = document.querySelector('.card-list');
      if (!list) return;
      dataCards.forEach((item, index) => {
        list.insertAdjacentHTML('beforeend', this.tplCardItem(item, index));
      });
    },
    tplCardItem: function(item, index) {
      return `
      <div class='card-item' id='card-${index}'>
          <img src='${item.url_image}' alt='${item.title}'>
          <div class='card-info'>
              <p class='card-title'>${item.title}</p>
              <p class='card-desc'>${item.desc}</p>
              <a class='card-cta' href='${item.link}'>${item.cta}</a>
          </div>
      </div>`;
    }
  };
  CARD.init();
})();
