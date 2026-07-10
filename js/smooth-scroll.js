/* ==========================================================================
   SMOOTH SCROLL — Lenis + GSAP ScrollTrigger sync
   ========================================================================== */
window.__lenis = null;

(function () {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function init() {
    if (typeof Lenis === "undefined") return;

    const lenis = new Lenis({
      duration: prefersReduced ? 0 : 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !prefersReduced,
      wheelMultiplier: 1,
      touchMultiplier: 1.2,
    });

    window.__lenis = lenis;

    lenis.on("scroll", () => {
      if (window.ScrollTrigger) ScrollTrigger.update();
      updateProgressBar();
      updateNavVisibility();
      updateBackToTop();
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    if (window.gsap && window.ScrollTrigger) {
      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    }

    // Anchor links use lenis.scrollTo
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener("click", (e) => {
        const targetId = a.getAttribute("href");
        if (targetId.length > 1) {
          const target = document.querySelector(targetId);
          if (target) {
            e.preventDefault();
            lenis.scrollTo(target, { offset: -80, duration: 1.4 });
            document.getElementById("mobile-menu")?.classList.remove("open");
            document.body.classList.remove("menu-open");
          }
        }
      });
    });
  }

  // Scroll progress bar
  function updateProgressBar() {
    const bar = document.getElementById("scroll-progress");
    if (!bar) return;
    const h = document.documentElement;
    const scrollTop = h.scrollTop || document.body.scrollTop;
    const scrollHeight = (h.scrollHeight || document.body.scrollHeight) - h.clientHeight;
    const pct = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    bar.style.width = pct + "%";
  }

  // Nav hide on scroll down / show on scroll up
  let lastScroll = 0;
  function updateNavVisibility() {
    const nav = document.getElementById("navbar");
    if (!nav) return;
    const current = window.scrollY;
    if (current > lastScroll && current > 120) {
      nav.classList.add("nav-hidden");
    } else {
      nav.classList.remove("nav-hidden");
    }
    lastScroll = current;
  }

  function updateBackToTop() {
    const btn = document.getElementById("back-to-top");
    if (!btn) return;
    if (window.scrollY > window.innerHeight) btn.classList.add("visible");
    else btn.classList.remove("visible");
  }

  document.addEventListener("app:reveal", init, { once: true });

  document.getElementById("back-to-top")?.addEventListener("click", () => {
    if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();
