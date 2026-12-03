// Controla la apertura y el cierre del menú de navegación.
const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector(".primary-nav");

if (menuButton && menu) {
  menuButton.addEventListener("click", () => {
    // Sincroniza el estado accesible del botón con la visibilidad del menú.
    const open = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Cerrar menú de navegación" : "Abrir menú de navegación");
    menu.classList.toggle("is-open", open);
  });
}

// Recupera el tema oscuro guardado y permite cambiarlo desde el botón.
const themeButton = document.querySelector(".theme-toggle");
if (localStorage.getItem("tema") === "oscuro") {
  document.documentElement.dataset.theme = "dark";
}

if (themeButton) {
  themeButton.addEventListener("click", () => {
    const dark = document.documentElement.dataset.theme !== "dark";
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("tema", dark ? "oscuro" : "claro");
    themeButton.setAttribute("aria-label", dark ? "Activar modo claro" : "Activar modo oscuro");
  });
}

// Actualiza automáticamente el año que aparece en el pie de página.
document.querySelectorAll("[data-year]").forEach((year) => {
  year.textContent = new Date().getFullYear();
});

// Valida el formulario de contacto y muestra una confirmación sin enviar datos.
const form = document.querySelector("#contact-form");
const status = document.querySelector("#form-status");

if (form instanceof HTMLFormElement && status) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    status.textContent = "Gracias por tu mensaje. Este formulario es una demostración y no envía datos.";
    form.reset();
  });
}
