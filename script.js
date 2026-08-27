(function () {
  "use strict";

  /* ---------- Sticky nav background ---------- */
  const nav = document.getElementById("siteNav");
  const onScroll = () => {
    nav.classList.toggle("is-scrolled", window.scrollY > 40);
  };
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile burger menu ---------- */
  const burger = document.getElementById("navBurger");
  const navLinks = document.getElementById("navLinks");
  burger.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", String(isOpen));
  });
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------- Menu tabs ---------- */
  const tabs = document.querySelectorAll(".menu__tab");
  const lists = document.querySelectorAll(".ticket__list");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const cat = tab.dataset.cat;
      tabs.forEach((t) => {
        t.classList.toggle("is-active", t === tab);
        t.setAttribute("aria-selected", String(t === tab));
      });
      lists.forEach((list) => {
        list.classList.toggle("is-hidden", list.dataset.cat !== cat);
      });
    });
  });

  /* ---------- Scroll reveal ---------- */
  const revealTargets = document.querySelectorAll(
    ".about__copy, .about__media, .menu__tabs, .ticket, .offer-card, .gallery__cell, .reserve__copy, .reserve__form, .boarding, .map-frame"
  );
  revealTargets.forEach((el) => el.classList.add("reveal"));

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealTargets.forEach((el) => io.observe(el));

  /* ---------- Reservation form validation ---------- */
  const form = document.getElementById("reserveForm");
  const successMsg = document.getElementById("reserveSuccess");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    const requiredFields = form.querySelectorAll("[required]");
    requiredFields.forEach((input) => {
      const field = input.closest(".field");
      const filled = input.value.trim().length > 0;
      field.classList.toggle("is-invalid", !filled);
      if (!filled) valid = false;
    });

    // simple phone sanity check
    const phone = document.getElementById("rPhone");
    const phoneField = phone.closest(".field");
    if (phone.value.trim() && phone.value.replace(/\D/g, "").length < 9) {
      phoneField.classList.add("is-invalid");
      valid = false;
    }

    if (!valid) {
      successMsg.classList.remove("is-visible");
      return;
    }

    successMsg.classList.add("is-visible");
    form.reset();
    setTimeout(() => successMsg.classList.remove("is-visible"), 6000);
  });

  // clear invalid state as the user types
  form.querySelectorAll("input, select").forEach((input) => {
    input.addEventListener("input", () => {
      input.closest(".field").classList.remove("is-invalid");
    });
  });

  /* ---------- Set min date for reservation to today ---------- */
  const dateInput = document.getElementById("rDate");
  if (dateInput) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.setAttribute("min", today);
  }
})();