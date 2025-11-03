document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".why-card");

    cards.forEach(card => {
        const title = card.querySelector(".why-card-title");

        title.addEventListener("click", (e) => {
            e.stopPropagation();

            // Cierra todas las cards excepto la que se clickeó
            cards.forEach(c => {
                if (c !== card) c.classList.remove("active");
            });

            // Alterna solo la card actual
            card.classList.toggle("active");
        });
    });
});
