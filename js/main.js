// Mobile nav toggle
document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.querySelector(".nav-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      document.body.classList.toggle("nav-open");
    });
  }

  // Contact form: no backend wired up yet — swap this handler for a real
  // endpoint (e.g. Formspree) or a mailto fallback when one exists.
  var form = document.querySelector("#contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var success = document.querySelector("#form-success");
      form.reset();
      form.style.display = "none";
      if (success) success.classList.add("show");
    });
  }
});
