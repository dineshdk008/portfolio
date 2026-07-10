/* ==========================================================================
   MAIN — nav interactions, mobile menu, form, active-link tracking, easter egg
   ========================================================================== */
(function () {
  /* ---------------- EmailJS init ---------------- */
  const EMAILJS_PUBLIC_KEY = "DC_ttX1jYC49BHR80";
  const EMAILJS_SERVICE_ID = "service_33qdlqn";
  const EMAILJS_TEMPLATE_ID = "template_7kmlw6f";

  if (window.emailjs) {
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
  }

  /* ---------------- Mobile menu ---------------- */
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobile-menu");

  hamburger?.addEventListener("click", () => {
    const open = mobileMenu.classList.toggle("open");
    hamburger.classList.toggle("open", open);
    hamburger.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("menu-open", open);
  });

  mobileMenu?.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      hamburger?.classList.remove("open");
      document.body.classList.remove("menu-open");
    })
  );

  /* ---------------- Active nav link on scroll ---------------- */
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  const linkObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((l) => l.classList.remove("active"));
          const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
          active?.classList.add("active");
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => linkObserver.observe(s));

  /* ---------------- Typing role text in hero ---------------- */
  const roles = ["UI/UX Designer", "Web Developer", "Digital Marketer", "Video Editor"];
  const typeTarget = document.getElementById("typing-role");
  if (typeTarget) {
    let roleIndex = 0,
      charIndex = 0,
      deleting = false;

    function typeLoop() {
      const current = roles[roleIndex];
      if (!deleting) {
        charIndex++;
        typeTarget.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          deleting = true;
          setTimeout(typeLoop, 1600);
          return;
        }
      } else {
        charIndex--;
        typeTarget.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }
      setTimeout(typeLoop, deleting ? 35 : 65);
    }
    document.addEventListener("app:reveal", () => setTimeout(typeLoop, 800), { once: true });
  }

  /* ---------------- Contact form ---------------- */
  const form = document.getElementById("contact-form");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const btn = form.querySelector("button[type='submit']");
    const originalText = btn.innerHTML;
    btn.innerHTML = `<span>Sending…</span>`;
    btn.disabled = true;

    const templateParams = {
      name: form.name.value,
      email: form.email.value,
      subject: form.subject.value,
      message: form.message.value,
    };

    if (!window.emailjs) {
      console.error("EmailJS SDK failed to load.");
      btn.innerHTML = `<span>Failed — Try Again</span>`;
      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.disabled = false;
      }, 2400);
      return;
    }

    emailjs
      .send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
      .then(() => {
        btn.innerHTML = `<span>Message Sent ✓</span>`;
        form.reset();
        setTimeout(() => {
          btn.innerHTML = originalText;
          btn.disabled = false;
        }, 2400);
      })
      .catch((err) => {
        console.error("EmailJS error:", err);
        btn.innerHTML = `<span>Failed — Try Again</span>`;
        setTimeout(() => {
          btn.innerHTML = originalText;
          btn.disabled = false;
        }, 2400);
      });
  });

  /* ---------------- Testimonial auto-slide ---------------- */
  const track = document.getElementById("testimonial-track");
  if (track) {
    const slides = track.children.length;
    let current = 0;
    setInterval(() => {
      current = (current + 1) % slides;
      track.style.transform = `translateX(-${current * 100}%)`;
    }, 5000);
  }

  /* ---------------- Konami code easter egg ---------------- */
  const konami = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
  let konamiIndex = 0;
  window.addEventListener("keydown", (e) => {
    konamiIndex = e.key === konami[konamiIndex] ? konamiIndex + 1 : 0;
    if (konamiIndex === konami.length) {
      konamiIndex = 0;
      triggerEasterEgg();
    }
  });

  function triggerEasterEgg() {
    const overlay = document.createElement("div");
    overlay.className = "fixed inset-0 z-[10001] flex items-center justify-center pointer-events-none";
    overlay.innerHTML = `<div class="font-display text-4xl md:text-6xl text-gradient" style="animation:spin 1.2s ease-out">Design. Develop. Market. Edit.</div>`;
    document.body.appendChild(overlay);
    if (window.gsap) {
      gsap.fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: 0.4 });
      gsap.to(overlay, { opacity: 0, delay: 2, duration: 0.6, onComplete: () => overlay.remove() });
    } else {
      setTimeout(() => overlay.remove(), 2400);
    }
  }

  /* ---------------- Footer year ---------------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
