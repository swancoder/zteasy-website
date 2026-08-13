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

  // Threat Research sidebar: highlight the link for whichever incident/section is in view
  var sidebarLinks = document.querySelectorAll(".sidebar-nav a[href^='#']");
  if (sidebarLinks.length && "IntersectionObserver" in window) {
    var linkByTargetId = {};
    sidebarLinks.forEach(function (link) {
      var target = document.getElementById(link.getAttribute("href").slice(1));
      if (target) linkByTargetId[target.id] = link;
    });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        sidebarLinks.forEach(function (l) { l.classList.remove("active"); });
        linkByTargetId[entry.target.id].classList.add("active");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(linkByTargetId).forEach(function (id) {
      observer.observe(document.getElementById(id));
    });
  }
});
