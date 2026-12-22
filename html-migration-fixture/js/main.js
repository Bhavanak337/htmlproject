const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
const bookingForm = document.querySelector("#booking-form");
const formStatus = document.querySelector("#form-status");
const pickupDate = document.querySelector("#pickup-date");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    primaryNav.classList.toggle("is-open", !isOpen);
  });

  primaryNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuToggle.setAttribute("aria-expanded", "false");
      primaryNav.classList.remove("is-open");
    }
  });
}

if (pickupDate) {
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60_000)
    .toISOString()
    .slice(0, 10);
  pickupDate.min = localToday;
}

if (bookingForm && formStatus) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.classList.remove("error");

    if (!bookingForm.reportValidity()) {
      formStatus.textContent = "Please complete the required fields with valid details.";
      formStatus.classList.add("error");
      return;
    }

    const formData = new FormData(bookingForm);
    const firstName = String(formData.get("name")).trim().split(/\s+/)[0];
    formStatus.textContent = `Thanks, ${firstName}. This demo request is ready, but it has not been sent.`;
    bookingForm.reset();
    if (pickupDate) {
      const today = new Date();
      pickupDate.min = new Date(today.getTime() - today.getTimezoneOffset() * 60_000)
        .toISOString()
        .slice(0, 10);
    }
  });
}

const currentYear = document.querySelector("#current-year");
if (currentYear) currentYear.textContent = String(new Date().getFullYear());
