const modal = document.querySelector("#booking-modal");
const form = document.querySelector("#booking-form");
const success = document.querySelector("#booking-success");
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");

document.querySelectorAll("[data-open-booking]").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    form.hidden = false;
    success.hidden = true;
  });
});

document.querySelectorAll("[data-close-booking]").forEach((button) => {
  button.addEventListener("click", closeModal);
});

modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  form.hidden = true;
  success.hidden = false;
});

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const dateInput = form.querySelector('input[type="date"]');
dateInput.min = new Date().toISOString().split("T")[0];
