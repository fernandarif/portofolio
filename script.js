// ---------- Preloader ----------
(function () {
  const preloader = document.getElementById("preloader");
  if (preloader) {
    document.body.style.overflow = "hidden";

    const dismissPreloader = () => {
      preloader.classList.add("closing");
      setTimeout(() => {
        preloader.classList.add("hide");
        document.body.style.overflow = "";
        document.body.classList.add("loaded");
      }, 800);
    };

    const timer = setTimeout(dismissPreloader, 2500);

    preloader.addEventListener("click", () => {
      clearTimeout(timer);
      dismissPreloader();
    });
  }
})();

// Tandai bahwa JavaScript berhasil jalan.
document.documentElement.classList.add("js");

// ---------- Tahun otomatis di footer ----------
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// ---------- Floating Pill Navbar Active State ----------
document.addEventListener("DOMContentLoaded", () => {
  const navItems = document.querySelectorAll(".floating-nav .nav-item");

  navItems.forEach((item) => {
    item.addEventListener("click", function () {
      navItems.forEach((nav) => nav.classList.remove("active"));
      this.classList.add("active");
    });
  });

  // Scroll spy for active nav item
  const sections = document.querySelectorAll("section, header#top, footer#contact");
  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      if (window.scrollY >= sectionTop - 150) {
        current = section.getAttribute("id");
      }
    });

    navItems.forEach((item) => {
      item.classList.remove("active");
      if (item.getAttribute("href") === `#${current}`) {
        item.classList.add("active");
      }
    });
  });
});

  // ---------- Flip card foto profil ----------
  const flipCard = document.getElementById("flipCard");

  if (flipCard) {
    let flipTimeout;

    const flipBack = () => {
      flipCard.classList.remove("flipped");
    };

    const doFlip = () => {
      // Kalau sedang terbalik dan diklik lagi, langsung balik ke depan
      if (flipCard.classList.contains("flipped")) {
        clearTimeout(flipTimeout);
        flipBack();
        return;
      }
      flipCard.classList.add("flipped");
      clearTimeout(flipTimeout);
      flipTimeout = setTimeout(flipBack, 3000);
    };

    flipCard.addEventListener("click", doFlip);

    // Aksesibilitas: bisa dipicu dengan keyboard (Enter / Spasi)
    flipCard.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        doFlip();
      }
    });
  }

// ---------- Reveal section saat discroll ----------
const revealEls = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && revealEls.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 },
  );

  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("in-view"));
}
