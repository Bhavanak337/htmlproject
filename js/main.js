const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
const reservationForm = document.querySelector("#reservation-form");
const formStatus = document.querySelector("#form-status");
const reservationDate = document.querySelector("#reservation-date");
const currentYear = document.querySelector("#current-year");
 
if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
 
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    primaryNav.classList.toggle("is-open", !isOpen);
  });
 
  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      primaryNav.classList.remove("is-open");
    });
  });
}
 
if (reservationDate) {
  const today = new Date();
  reservationDate.min = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
  ).toISOString().slice(0, 10);
}
 
if (reservationForm && formStatus) {
  reservationForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.className = "";
 
    if (!reservationForm.reportValidity()) {
      formStatus.textContent = "Please complete all required fields.";
      formStatus.classList.add("error");
      return;
    }
 
    const formData = new FormData(reservationForm);
    const name = String(formData.get("name")).trim();
 
    formStatus.textContent = `Thanks, ${name}. Your reservation request is ready.`;
    formStatus.classList.add("success");
    reservationForm.reset();
  });
}
 
if (currentYear) {
  currentYear.textContent = String(new Date().getFullYear());
}
