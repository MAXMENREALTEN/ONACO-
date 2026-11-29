(function () {
  var header = document.getElementById("site-header");
  var scrolledOn = "fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-cream/95 backdrop-blur-md border-b border-line shadow-sm";
  var scrolledOff = "fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-cream/40 backdrop-blur-sm border-b border-transparent";

  function onScroll() {
    if (!header) return;
    header.className = window.scrollY > 40 ? scrolledOn : scrolledOff;
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  function nav(id) {
    closeMobile();
    var el = document.getElementById(id);
    if (!el) return;
    var y = el.getBoundingClientRect().top + window.scrollY - 70;
    window.scrollTo({ top: y, behavior: "smooth" });
  }

  var mobileNav = document.getElementById("mobile-nav");
  var toggle = document.getElementById("menu-toggle");
  var iconMenu = document.getElementById("icon-menu");
  var iconClose = document.getElementById("icon-close");

  function closeMobile() {
    if (!mobileNav || !toggle) return;
    mobileNav.classList.add("hidden");
    toggle.setAttribute("aria-expanded", "false");
    if (iconMenu) iconMenu.classList.remove("hidden");
    if (iconClose) iconClose.classList.add("hidden");
  }

  function openMobile() {
    if (!mobileNav || !toggle) return;
    mobileNav.classList.remove("hidden");
    toggle.setAttribute("aria-expanded", "true");
    if (iconMenu) iconMenu.classList.add("hidden");
    if (iconClose) iconClose.classList.remove("hidden");
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      if (mobileNav && mobileNav.classList.contains("hidden")) openMobile();
      else closeMobile();
    });
  }

  document.querySelectorAll("[data-nav]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      nav(btn.getAttribute("data-nav"));
    });
  });

  document.querySelectorAll("[data-nav-top]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      closeMobile();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  var reserveLinks = document.querySelectorAll('a[href="#reservation"]');
  reserveLinks.forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      nav("reservation");
    });
  });

  var form = document.getElementById("reservation-form");
  var submit = document.getElementById("reservation-submit");
  if (form && submit) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      submit.textContent = "Demande envoyée";
      setTimeout(function () {
        submit.textContent = "Réserver";
      }, 4000);
    });
  }
})();
