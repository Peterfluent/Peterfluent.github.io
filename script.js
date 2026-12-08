// Noble Rank Digital Service LLC — shared site behaviour
// Mobile nav, FAQ accordion, reveal-on-scroll, contact form validation.

document.addEventListener("DOMContentLoaded", function () {
  // Mobile navigation toggle
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Reveal on scroll
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  // FAQ accordion
  document.querySelectorAll(".faq-item").forEach(function (item) {
    var btn = item.querySelector(".faq-q");
    var panel = item.querySelector(".faq-a");
    if (!btn || !panel) return;
    btn.addEventListener("click", function () {
      var isOpen = item.classList.toggle("open");
      panel.style.maxHeight = isOpen ? panel.scrollHeight + "px" : "0px";
      btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  });

  // Contact form validation (front-end).
  // At launch, connect the form to an endpoint (Netlify Forms is already
  // enabled via data-netlify="true" on the form element, or replace with
  // the studio's chosen form handler).
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (event) {
      var valid = true;
      form.querySelectorAll("[required]").forEach(function (field) {
        field.classList.remove("field-error");
        if (!field.value.trim()) {
          field.classList.add("field-error");
          valid = false;
        }
        if (field.type === "email" && field.value &&
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
          field.classList.add("field-error");
          valid = false;
        }
      });
      if (!valid) {
        event.preventDefault();
        return;
      }
      var success = document.getElementById("form-success");
      if (success && !form.getAttribute("action")) {
        event.preventDefault();
        success.classList.add("show");
        form.reset();
        success.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  }

  // Footer year
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
