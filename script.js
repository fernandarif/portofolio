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

  // ---------- Interactive Hanging ID Card Physics & Swinging ----------
  const hangingWrapper = document.getElementById("hangingWrapper");
  const swingCard = document.getElementById("swingCard");

  if (hangingWrapper && swingCard) {
    let isDragging = false;
    let startX = 0;
    let currentAngle = 0;
    let targetAngle = 0;
    let velocity = 0;
    let damping = 0.90;
    let stiffness = 0.12;
    let lastMouseX = 0;
    let dragOffset = 0;

    const onPointerDown = (e) => {
      isDragging = true;
      startX = e.clientX || (e.touches && e.touches[0].clientX);
      lastMouseX = startX;
      swingCard.style.transition = "none";
    };

    const onPointerMove = (e) => {
      if (!isDragging) return;
      const clientX = e.clientX || (e.touches && e.touches[0].clientX);
      const deltaX = clientX - startX;
      dragOffset = deltaX * 0.35;
      
      const moveVelocity = clientX - lastMouseX;
      targetAngle = Math.max(-30, Math.min(30, dragOffset * 0.25 + moveVelocity * 0.4));
      currentAngle = targetAngle;
      
      swingCard.style.transform = `rotate(${currentAngle}deg) translateX(${dragOffset}px)`;
      lastMouseX = clientX;
    };

    const onPointerUp = () => {
      if (!isDragging) return;
      isDragging = false;
      
      let animAngle = currentAngle;
      let animVelocity = velocity;
      
      const springLoop = () => {
        if (Math.abs(animAngle) < 0.05 && Math.abs(animVelocity) < 0.05 && !isDragging) {
          swingCard.style.transform = `rotate(0deg) translateX(0px)`;
          return;
        }
        
        let force = -stiffness * animAngle;
        animVelocity = (animVelocity + force) * damping;
        animAngle += animVelocity;
        
        swingCard.style.transform = `rotate(${animAngle}deg) translateX(${animAngle * 0.4}px)`;
        
        if (!isDragging) {
          requestAnimationFrame(springLoop);
        }
      };
      
      requestAnimationFrame(springLoop);
    };

    swingCard.addEventListener("mousedown", onPointerDown);
    window.addEventListener("mousemove", onPointerMove);
    window.addEventListener("mouseup", onPointerUp);

    swingCard.addEventListener("touchstart", onPointerDown, { passive: true });
    window.addEventListener("touchmove", onPointerMove, { passive: true });
    window.addEventListener("touchend", onPointerUp);
  }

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
