(function () {
  const root = document.documentElement;
  const saved = localStorage.getItem("gk-theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initial = saved || (prefersDark ? "dark" : "light");
  root.setAttribute("data-theme", initial);

  function updateThemeButton() {
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;
    const isDark = root.getAttribute("data-theme") === "dark";
    btn.textContent = isDark ? "☀ Light" : "☾ Dark";
  }

  document.addEventListener("DOMContentLoaded", function () {
    updateThemeButton();

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", next);
        localStorage.setItem("gk-theme", next);
        updateThemeButton();
      });
    }

    // Publication topic filters
    const filterBtns = document.querySelectorAll(".filter-btn");
    const pubCards = document.querySelectorAll(".pub-card");
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        filterBtns.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        const filter = btn.getAttribute("data-filter");
        pubCards.forEach(function (card) {
          const cats = (card.getAttribute("data-category") || "").split(" ");
          if (filter === "all" || cats.includes(filter)) {
            card.classList.remove("hidden");
          } else {
            card.classList.add("hidden");
          }
        });
      });
    });

    // BibTeX toggles
    document.querySelectorAll("[data-bib-target]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const target = document.getElementById(btn.getAttribute("data-bib-target"));
        if (target) target.classList.toggle("open");
      });
    });

    // BibTeX copy buttons
    document.querySelectorAll(".copy-bib").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const pre = btn.parentElement.querySelector("pre");
        if (!pre) return;
        navigator.clipboard.writeText(pre.textContent.trim()).then(function () {
          const orig = btn.textContent;
          btn.textContent = "Copied!";
          setTimeout(function () { btn.textContent = orig; }, 1600);
        });
      });
    });
  });
})();
