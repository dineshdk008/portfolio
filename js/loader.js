/* ==========================================================================
   LOADER — cinematic progress + reveal
   ========================================================================== */
(function () {
  const loader = document.getElementById("loader");
  const bar = document.getElementById("loader-bar");
  const pct = document.getElementById("loader-pct");
  const quadSpans = document.querySelectorAll(".loader-quad span");

  if (!loader) return;

  let progress = 0;
  const duration = 1800; // ms, minimum cinematic duration
  const start = performance.now();

  function tick(now) {
    const elapsed = now - start;
    // Ease progress toward 100 but never let real load lag behind too much
    progress = Math.min(100, Math.round((elapsed / duration) * 100));
    if (bar) bar.style.width = progress + "%";
    if (pct) pct.textContent = String(progress).padStart(3, "0");

    quadSpans.forEach((span, i) => {
      if (progress > (i + 1) * 22) span.style.opacity = "1";
    });

    if (progress < 100) {
      requestAnimationFrame(tick);
    } else {
      finish();
    }
  }

  function finish() {
    document.dispatchEvent(new CustomEvent("app:loaded"));
    if (window.gsap) {
      gsap.to(loader, {
        opacity: 0,
        duration: 0.9,
        ease: "power2.out",
        delay: 0.2,
        onComplete: () => {
          loader.style.display = "none";
          document.body.style.overflow = "";
          document.dispatchEvent(new CustomEvent("app:reveal"));
        },
      });
    } else {
      loader.style.transition = "opacity .6s ease";
      loader.style.opacity = "0";
      setTimeout(() => {
        loader.style.display = "none";
        document.body.style.overflow = "";
        document.dispatchEvent(new CustomEvent("app:reveal"));
      }, 600);
    }
  }

  document.body.style.overflow = "hidden";
  requestAnimationFrame(tick);
})();
