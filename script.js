/* ============================================================
   David Salinas — interactions
   Menu, language specimen, clock, active nav.
   Everything degrades without JavaScript.
   ============================================================ */

(() => {
  "use strict";

  /* ---------- Year + Bogotá clock ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const clockEl = document.getElementById("clock");
  if (clockEl) {
    const timeFormat = new Intl.DateTimeFormat("en-GB", {
      timeZone: "America/Bogota",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    });
    const tick = () => {
      clockEl.textContent = timeFormat.format(new Date());
    };
    tick();
    window.setInterval(tick, 30000);
  }

  /* ---------- Lesson language toggle ---------- */
  const specimen = document.getElementById("specimen");
  if (specimen) {
    const buttons = Array.from(specimen.querySelectorAll("[data-lang]"));
    const fields = Array.from(specimen.querySelectorAll("[data-es][data-en]"));

    const setLanguage = (lang) => {
      specimen.setAttribute("lang", lang);
      buttons.forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
      });
      fields.forEach((field) => {
        const text = field.getAttribute(`data-${lang}`);
        if (text) field.textContent = text;
      });
    };

    buttons.forEach((button) => {
      button.addEventListener("click", () => setLanguage(button.dataset.lang));
    });
  }

  /* ---------- Mobile navigation ---------- */
  const menuBtn = document.getElementById("menu-btn");
  const mobileNav = document.getElementById("mobile-nav");
  const pageMain = document.querySelector("main");
  const pageFooter = document.querySelector(".colophon");

  if (menuBtn && mobileNav) {
    const firstLink = mobileNav.querySelector("a");
    let isOpen = false;

    const setMenu = (open, restoreFocus = false) => {
      isOpen = open;
      menuBtn.textContent = open ? "Close" : "Menu";
      menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      menuBtn.setAttribute("aria-expanded", String(open));
      mobileNav.classList.toggle("open", open);
      document.body.classList.toggle("menu-open", open);

      if (pageMain) pageMain.inert = open;
      if (pageFooter) pageFooter.inert = open;

      if (open) {
        mobileNav.removeAttribute("inert");
        window.setTimeout(() => {
          if (isOpen && firstLink) firstLink.focus();
        }, 220);
      } else {
        mobileNav.setAttribute("inert", "");
        if (restoreFocus) menuBtn.focus();
      }
    };

    menuBtn.addEventListener("click", () => setMenu(!isOpen));

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenu(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && isOpen) setMenu(false, true);
    });

    const desktopQuery = window.matchMedia("(min-width: 821px)");
    desktopQuery.addEventListener("change", (event) => {
      if (event.matches && isOpen) setMenu(false);
    });
  }

  /* ---------- Active section in nav ---------- */
  const navLinks = Array.from(document.querySelectorAll(".nav a:not(.nav-contact)"));
  const sections = ["work", "services", "about"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ("IntersectionObserver" in window && navLinks.length && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
          });
        });
      },
      { rootMargin: "-40% 0px -52% 0px", threshold: 0 }
    );

    sections.forEach((section) => navObserver.observe(section));
  }
})();
