/* ==========================================
   ANIMATIONS & SCROLL CHOREOGRAPHY (js/animations.js)
   Powered by GSAP, ScrollTrigger, and Lenis (60fps)
   ========================================== */

export function initAnimations() {
  // 1. Initialize Lenis Smooth Scroll
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    wheelMultiplier: 1,
    normalizeWheel: true,
    prevent: (node) => node.closest('.modal-drawer') !== null,
  });

  function raf(time) {
    lenis.raf(time);
    ScrollTrigger.update();
    requestAnimationFrame(raf);
  }

  requestAnimationFrame(raf);

  // Synchronize Lenis with GSAP ScrollTrigger
  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);

  // 2. Scroll Progress Bar Update (Horizontal Top Bar)
  const progressBar = document.querySelector('.scroll-progress-bar');
  if (progressBar) {
    window.addEventListener('scroll', () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      progressBar.style.width = `${progress}%`;
    });
  }

  // 3. Intro Circular Reveal & Initial Load Cinematic Reveal (Hero Section)
  const introOverlay = document.getElementById('introOverlay');

  function triggerHeroReveal() {
    let mm = gsap.matchMedia();

    mm.add("(min-width: 769px)", () => {
      const heroTL = gsap.timeline({ defaults: { ease: 'power3.out' } });
      heroTL
        .from('.site-header', { y: -50, opacity: 0, duration: 1 })
        .from('.hero-title', { y: 120, opacity: 0, duration: 1.2, stagger: 0.15 }, '-=0.6')
        .from('.hero-subtitle', { y: 30, opacity: 0, duration: 0.8 }, '-=0.8')
        .from('.hero-socials', { y: 20, opacity: 0, duration: 0.8 }, '-=0.6')
        .from('.hero-cta', { y: 20, opacity: 0, duration: 0.8 }, '-=0.6')
        .from('.hero-visual', { scale: 0.9, opacity: 0, duration: 1.2 }, '-=1');
    });

    mm.add("(max-width: 768px)", () => {
      const heroTL = gsap.timeline({ defaults: { ease: 'power3.out' } });
      heroTL
        .from('.site-header', { y: -30, opacity: 0, duration: 0.8 })
        .from('.hero-title', { y: 60, opacity: 0, duration: 1, stagger: 0.1 }, '-=0.4')
        .from('.hero-subtitle, .hero-socials, .hero-cta, .hero-visual', { y: 20, opacity: 0, duration: 0.8, stagger: 0.08 }, '-=0.6');
    });
  }

  if (introOverlay) {
    document.body.style.overflow = 'hidden';

    const introTL = gsap.timeline({
      onComplete: () => {
        introOverlay.style.display = 'none';
        introOverlay.style.pointerEvents = 'none';
        document.body.style.overflow = '';
        triggerHeroReveal();
      }
    });

    // Object to track percentage for animation
    const progressObj = { val: 0 };

    introTL
      // 1. Liquid Fill & Progress Bar (0.0s – 1.5s)
      .to(progressObj, {
        val: 100,
        duration: 1.5,
        ease: 'power1.inOut',
        onUpdate: () => {
          const percent = Math.round(progressObj.val);
          document.getElementById('introPercent').textContent = percent + '%';
          document.querySelector('.liquid-fill-container').style.height = percent + '%';
          document.getElementById('introProgressFill').style.width = percent + '%';
        }
      })
      // 2. Transition (1.5s – 2.0s)
      .to('.intro-content', { opacity: 0, duration: 0.3, ease: 'power2.in' }, 'reveal')
      .to('.intro-overlay', {
        clipPath: 'circle(0% at 50% 50%)',
        webkitClipPath: 'circle(0% at 50% 50%)',
        duration: 0.8,
        ease: 'power3.inOut'
      }, 'reveal');
  } else {
    triggerHeroReveal();
  }

  // 4. Scroll-Driven Transition: Hero to Dashboard
  gsap.to('.hero-section', {
    scrollTrigger: {
      trigger: '.hero-section',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
      pin: false,
    },
    opacity: 0.2,
    y: -80,
  });

  // 5. Typewriter Scroll Effect for Section Title ("Dashboard & Works")
  const sectionTitle = document.querySelector('.section-title');
  if (sectionTitle) {
    const text = sectionTitle.textContent;
    sectionTitle.innerHTML = text.split('').map(char => 
      char === ' ' ? '&nbsp;' : `<span class="char-typing">${char}</span>`
    ).join('') + '<span class="typing-cursor"></span>';

    gsap.to(sectionTitle.querySelectorAll('.char-typing'), {
      scrollTrigger: {
        trigger: sectionTitle,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
      opacity: 1,
      y: 0,
      duration: 0.05,
      stagger: 0.04,
      ease: 'power1.out',
    });
  }

  // 6. Stagger reveal for Bento Grid Cards on scroll
  const bentoCards = document.querySelectorAll('.bento-card');
  bentoCards.forEach((card, index) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
      y: 50,
      opacity: 0,
      duration: 0.8,
      delay: index * 0.1,
      ease: 'power3.out',
    });
  });
}

