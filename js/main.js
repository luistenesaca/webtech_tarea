document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#formulario-contacto");
  const notice = document.querySelector("#mensaje-formulario");

  if (form && notice) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        return;
      }
      notice.hidden = false;
      notice.focus();
      form.reset();
      form.classList.remove("was-validated");
    });
  }
});
