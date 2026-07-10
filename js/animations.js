/* ==========================================================================
   ANIMATIONS — GSAP timelines, ScrollTrigger reveals, text splits, counters
   ========================================================================== */
(function () {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.addEventListener("app:reveal", () => {
    if (!window.gsap) return;
    gsap.registerPlugin(ScrollTrigger);

    if (prefersReduced) {
      document.querySelectorAll(".reveal").forEach((el) => (el.style.opacity = 1));
      runHero(true);
      return;
    }

    splitText();
    runHero();
    sectionReveals();
    counters();
    tiltCards();
    marqueePause();
    magneticButtons();
    heroParallax();
  }, { once: true });

  /* ---------------- Text splitting into chars/words ---------------- */
  function splitIntoChars(el) {
    const text = el.textContent;
    el.textContent = "";
    el.setAttribute("aria-label", text);
    [...text].forEach((ch) => {
      const span = document.createElement("span");
      span.className = "char";
      span.textContent = ch === " " ? "\u00A0" : ch;
      span.setAttribute("aria-hidden", "true");
      el.appendChild(span);
    });
  }

  function splitText() {
    document.querySelectorAll("[data-split='chars']").forEach(splitIntoChars);
  }

  /* ---------------- Hero entrance timeline ---------------- */
  function runHero(instant) {
    const tl = gsap.timeline({ delay: instant ? 0 : 0.15 });
    tl.from(".hero-quad span", {
      scale: 0,
      opacity: 0,
      duration: instant ? 0 : 0.6,
      stagger: 0.08,
      ease: "back.out(2)",
    })
      .from(
        ".hero-greeting .char",
        { yPercent: 120, opacity: 0, duration: instant ? 0 : 0.7, stagger: 0.015, ease: "power4.out" },
        "-=0.2"
      )
      .from(
        ".hero-title .char",
        { yPercent: 120, opacity: 0, duration: instant ? 0 : 0.9, stagger: 0.02, ease: "power4.out" },
        "-=0.5"
      )
      .from(
        ".hero-sub",
        { y: 20, opacity: 0, duration: instant ? 0 : 0.8, ease: "power3.out" },
        "-=0.4"
      )
      .from(
        ".hero-cta",
        { y: 16, opacity: 0, duration: instant ? 0 : 0.7, stagger: 0.1, ease: "power3.out" },
        "-=0.5"
      )
      .from(
        ".hero-scroll-cue",
        { opacity: 0, duration: instant ? 0 : 0.6 },
        "-=0.3"
      );
  }

  /* ---------------- Section reveal patterns ---------------- */
  function sectionReveals() {
    // Generic fade-up
    gsap.utils.toArray("[data-reveal='up']").forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        }
      );
    });

    // Fade + scale
    gsap.utils.toArray("[data-reveal='scale']").forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        }
      );
    });

    // Slide from left/right
    gsap.utils.toArray("[data-reveal='left']").forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, x: -60 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        }
      );
    });
    gsap.utils.toArray("[data-reveal='right']").forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, x: 60 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        }
      );
    });

    // Rotate in
    gsap.utils.toArray("[data-reveal='rotate']").forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, rotate: -6, y: 30 },
        {
          opacity: 1,
          rotate: 0,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        }
      );
    });

    // Staggered groups
    gsap.utils.toArray("[data-reveal-group]").forEach((group) => {
      const items = group.querySelectorAll("[data-reveal-item]");
      gsap.fromTo(
        items,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: group, start: "top 80%" },
        }
      );
    });

    // Section headings split lines
    document.querySelectorAll("[data-split='lines']").forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 30, filter: "blur(6px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        }
      );
    });
  }

  /* ---------------- Animated counters ---------------- */
  function counters() {
    document.querySelectorAll("[data-counter]").forEach((el) => {
      const target = parseFloat(el.dataset.counter);
      const decimals = el.dataset.counter.includes(".") ? 1 : 0;
      const obj = { val: 0 };
      ScrollTrigger.create({
        trigger: el,
        start: "top 85%",
        once: true,
        onEnter: () => {
          gsap.to(obj, {
            val: target,
            duration: 2,
            ease: "power2.out",
            onUpdate: () => {
              el.textContent = obj.val.toFixed(decimals);
            },
          });
        },
      });
    });
  }

  /* ---------------- 3D tilt on cards ---------------- */
  function tiltCards() {
    document.querySelectorAll(".card-tilt").forEach((card) => {
      const strength = 10;
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        gsap.to(card, {
          rotateY: px * strength,
          rotateX: -py * strength,
          duration: 0.4,
          ease: "power2.out",
          transformPerspective: 700,
        });
      });
      card.addEventListener("mouseleave", () => {
        gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.6, ease: "power3.out" });
      });
    });
  }

  /* ---------------- Marquee pause on hover handled via CSS; ensure track duplicated ---------------- */
  function marqueePause() {
    document.querySelectorAll(".marquee-track").forEach((track) => {
      track.innerHTML += track.innerHTML; // duplicate for seamless loop
    });
  }

  /* ---------------- Magnetic + ripple buttons ---------------- */
  function magneticButtons() {
    document.querySelectorAll(".btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const rect = btn.getBoundingClientRect();
        const ripple = document.createElement("span");
        ripple.className = "ripple";
        ripple.style.left = e.clientX - rect.left + "px";
        ripple.style.top = e.clientY - rect.top + "px";
        btn.appendChild(ripple);
        setTimeout(() => ripple.remove(), 650);
      });
    });
  }

  /* ---------------- Hero mouse parallax ---------------- */
  function heroParallax() {
    const hero = document.getElementById("hero");
    if (!hero) return;
    const layers = hero.querySelectorAll("[data-parallax]");
    hero.addEventListener("mousemove", (e) => {
      const rect = hero.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      layers.forEach((layer) => {
        const depth = parseFloat(layer.dataset.parallax) || 20;
        gsap.to(layer, { x: px * depth, y: py * depth, duration: 0.8, ease: "power2.out" });
      });
    });
  }
})();
