/* =========================
   FORM VALIDATION
========================= */
(function () {
  const forms = document.querySelectorAll("form");

  if (!forms.length) return;

  forms.forEach((form) => {
    form.addEventListener("submit", (event) => {
      let valid = true;
      const requiredFields = form.querySelectorAll("[required]");

      requiredFields.forEach((field) => {
        if (!field.value.trim()) {
          valid = false;
          field.classList.add("input-error");
        } else {
          field.classList.remove("input-error");
        }
      });

      if (!valid) {
        event.preventDefault();
        alert("Please fill all required fields correctly.");
      }
    });
  });
})();
