const filterButtons = document.querySelectorAll("[data-filter]");
const productCards = document.querySelectorAll(".product-card");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const filterValue = button.getAttribute("data-filter");

        productCards.forEach(card => {
            if (filterValue === "all" || card.classList.contains(filterValue)) {
                card.style.display = "block";
            } else {
                card.style.display =  "none";

            }
        });
    
    });
});
const viewButtons = document.querySelectorAll(".view-btn");
const modal = document.getElementById("product-modal");
const modalTitle = document.querySelector(".modal-title");
const modalDescription = document.querySelector(".modal-description");
const closeBtn = document.querySelector(".close-btn");

viewButtons.forEach(button => {
  button.addEventListener("click", (e) => {
    const card = e.target.closest(".product-card");
    const title = card.querySelector("h2").textContent;
    const desc = card.querySelector("p").textContent;

    modalTitle.textContent = title;
    modalDescription.textContent = desc;
    modal.classList.remove("hidden");
  });
});

closeBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
});
document.querySelectorAll('.view-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.product-card');
    const price = card.querySelector('.price');
    price.classList.toggle('hidden');
  });
});
