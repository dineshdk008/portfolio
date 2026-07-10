/* ==========================================================================
   CUSTOM CURSOR — smooth follow, magnetic buttons, view-state on cards
   ========================================================================== */
(function () {
  const isTouch = window.matchMedia("(hover: none)").matches;
  if (isTouch) return;

  const dot = document.querySelector(".cursor-dot");
  const ring = document.querySelector(".cursor-ring");
  if (!dot || !ring) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let dotX = mouseX, dotY = mouseY;
  let ringX = mouseX, ringY = mouseY;

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function render() {
    // dot: near-instant
    dotX += (mouseX - dotX) * 0.35;
    dotY += (mouseY - dotY) * 0.35;
    // ring: laggy smooth interpolation
    ringX += (mouseX - ringX) * 0.14;
    ringY += (mouseY - ringY) * 0.14;

    dot.style.transform = `translate(${dotX}px, ${dotY}px) translate(-50%, -50%)`;
    ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;

    requestAnimationFrame(render);
  }
  requestAnimationFrame(render);

  // Hover states
  const hoverables = document.querySelectorAll("a, button, .cursor-hover");
  hoverables.forEach((el) => {
    el.addEventListener("mouseenter", () => ring.classList.add("is-hover"));
    el.addEventListener("mouseleave", () => ring.classList.remove("is-hover"));
  });

  const viewables = document.querySelectorAll(".cursor-view");
  const label = ring.querySelector(".cursor-label");
  viewables.forEach((el) => {
    el.addEventListener("mouseenter", () => {
      ring.classList.add("is-view");
      if (label) label.textContent = el.dataset.cursorText || "VIEW";
    });
    el.addEventListener("mouseleave", () => ring.classList.remove("is-view"));
  });

  // Magnetic effect on elements with .magnetic
  document.querySelectorAll(".magnetic").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - rect.left - rect.width / 2;
      const relY = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${relX * 0.3}px, ${relY * 0.3}px)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "translate(0, 0)";
    });
  });
})();
