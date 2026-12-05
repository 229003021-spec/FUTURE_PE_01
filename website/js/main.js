/* ==========================================================================
   Fuel – Natural Fresh Juice | Interactive Navigation & Menu Filters
   ========================================================================== */

(function () {
  const menuBtn = document.getElementById("fruitMenuBtn");
  const navPanel = document.getElementById("navPanel");
  const navBackdrop = document.getElementById("navBackdrop");

  if (menuBtn && navPanel && navBackdrop) {
    const navLinks = navPanel.querySelectorAll("a");

    function openMenu() {
      menuBtn.setAttribute("aria-expanded", "true");
      navPanel.classList.add("is-open");
      navBackdrop.classList.add("is-open");
      navPanel.setAttribute("aria-hidden", "false");
    }

    function closeMenu() {
      menuBtn.setAttribute("aria-expanded", "false");
      navPanel.classList.remove("is-open");
      navBackdrop.classList.remove("is-open");
      navPanel.setAttribute("aria-hidden", "true");
    }

    menuBtn.addEventListener("click", function () {
      const isExpanded = menuBtn.getAttribute("aria-expanded") === "true";
      if (isExpanded) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    navBackdrop.addEventListener("click", closeMenu);

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        closeMenu();
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") {
        closeMenu();
        menuBtn.focus();
      }
    });
  }

  /* Menu Category Filter Pills (active on menu.html) */
  const filterButtons = document.querySelectorAll("[data-filter]");
  const categoryCards = document.querySelectorAll("[data-category]");

  if (filterButtons.length > 0 && categoryCards.length > 0) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const selected = btn.getAttribute("data-filter");

        filterButtons.forEach(function (b) {
          b.classList.remove("is-active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-pressed", "true");

        categoryCards.forEach(function (card) {
          const cat = card.getAttribute("data-category");
          if (selected === "all" || cat === selected) {
            card.classList.remove("is-hidden");
          } else {
            card.classList.add("is-hidden");
          }
        });
      });
    });
  }
})();
