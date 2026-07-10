/* ==========================================================================
   PROJECTS — data-driven showcase + detail overlay
   ========================================================================== */
(function () {
  const PROJECTS = [
    {
      id: "chat",
      title: "Real-Time Chat Web Application",
      category: "Website Development",
      quad: "q-develop",
      image: "assets/chat.png",
      description:
        "A live messaging platform with file sharing and AJAX-powered updates — no page reloads, just a chat that feels instant.",
      stack: ["PHP", "JavaScript", "MySQL", "AJAX"],
      stats: [
        { label: "Latency", value: "<1s" },
        { label: "File Sharing", value: "Yes" },
      ],
      overview: "Real-time messaging web app with live updates and file sharing.",
      problem: "Needed a messaging system that felt real-time without a full modern JS framework.",
      research: "Evaluated polling vs. AJAX-driven refresh strategies for near-real-time delivery.",
      development: "PHP/MySQL backend with an AJAX polling layer and a file-sharing pipeline.",
      links: { live: "#", paper: null },
      credit: "solo project",
    },
    {
      id: "lufthansa",
      title: "Lufthansa Flight Booking",
      category: "UI / UX Design",
      quad: "q-design",
      image: "assets/luf.png",
      description:
        "An flight reservation experience redesigned in Figma - from search and seat selection - focused on reducing decision friction for long-haul bookings.",
      stack: ["Figma", "Prototyping", "User Research"],
      stats: [
        { label: "Screens", value: "24" },
        { label: "Flows Mapped", value: "5" },
      ],
      overview:
        "A full booking-flow redesign exploring how to make a dense, multi-step airline UX feel calm and confident.",
      problem:
        "Airline booking flows bury critical decisions (fare rules, baggage, seat class) behind dense forms, causing drop-off.",
      research: "Competitive audits of major carriers plus flow-mapping to isolate friction points in the checkout funnel.",
      development: "High-fidelity prototypes built in Figma with interactive states for every decision point in the journey.",
      links: { live: "https://www.figma.com/proto/Lhhba7WS17vMmlybwMC3gy/Lufthansa?node-id=2-3&starting-point-node-id=2%3A3&t=Jld1hXkquKzdx9CD-1&scaling=contain&content-scaling=fixed", paper: null },
      credit: "solo project",
    },
    {
      id: "pizza",
      title: "Slice Spot- Pizza Delivery App",
      category: "UI / UX Design",
      quad: "q-design",
      image: "assets/slicespot.png",
      description:
        "A mobile-first ordering experience built around speed — fewer taps from craving to checkout, with a customization flow that stays visual instead of form-heavy.",
      stack: ["Figma", "Mobile UX", "Prototyping"],
      stats: [
        { label: "Screens", value: "18" },
        { label: "Tap-to-order", value: "3 taps" },
      ],
      overview: "Mobile-first food ordering concept prioritizing speed and visual customization.",
      problem: "Most delivery apps make customization a chore of checkboxes rather than a visual, tappable experience.",
      research: "Studied ordering patterns across leading delivery apps to find where users abandon customization.",
      development: "Prototyped a drag-and-tap topping builder with live price and calorie feedback.",
      links: { live: "https://www.figma.com/proto/h2CLQHWbWYS8alltJy9Dc3/Pizza?node-id=2-2&p=f&t=0o7OLyGJNW584Fsb-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2%3A2", paper: null },
      credit: "solo project",
    },
    {
      id: "canvas",
      title: "Canvas LMS Redesign",
      category: "UI / UX Design",
      quad: "q-design",
      image: "assets/canvas.png",
      description:
        "A light/dark theme redesign of the Canvas learning platform with a cleaner information architecture, built to reduce the clicks between a student and their actual coursework.",
      stack: ["Figma", "Design Systems", "IA"],
      stats: [
        { label: "IA Depth Reduced", value: "40%" },
        { label: "Theme Modes", value: "2" },
      ],
      overview: "Redesign of Canvas LMS focused on information architecture and dual theming.",
      problem: "Coursework, grades, and announcements are scattered across too many nested clicks.",
      research: "Card-sorted the existing IA with peer students to find a flatter, more intuitive structure.",
      development: "Rebuilt core screens in both light and dark themes with a consistent component system.",
      links: { live: "https://www.figma.com/proto/wryjEsBfJC0EpUONYJNGJm/Canvas?node-id=4-2&p=f&t=z8WC5Jo4DBnsQ3xY-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=4%3A2", paper: null },
      credit: "solo project",
    },
    {
      id: "spotify",
      title: "Spotify Clone",
      category: "UI / UX Design",
      quad: "q-design",
      image: "assets/spotify.png",
      description:
        "A responsive recreation of Spotify's desktop and mobile experience, built around a reusable component system rather than one-off screens.",
      stack: ["Figma", "Design Thinking", "UI"],
      stats: [
        { label: "Components", value: "30+" },
        { label: "Breakpoints", value: "3" },
      ],
      overview: "Desktop and mobile Spotify recreation with a reusable UI component system.",
      problem: "Practicing how to translate a complex, data-dense music UI into reusable front-end components.",
      research: "Deconstructed Spotify's actual component patterns across desktop and mobile breakpoints.",
      development: "Built with vanilla HTML/CSS/JS, focusing on a component library that scales across views.",
      links: { live: "https://www.figma.com/proto/lOoWSR2rS3o8q0mWUZChIJ/Spotify-Clone?node-id=2-2&p=f&t=8q0letpwvUiHLKBn-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2%3A2", paper: null },
      credit: "solo project",
    },
    {
      id: "ecpe",
      title: "Emotion-Cause Pair Extraction",
      category: "AI / NLP Research",
      quad: "q-develop",
      image: "assets/emotion.png",
      description:
        "A sarcasm-aware NLP system that finds emotions and their causes inside real text — combining a RoBERTa sarcasm detector with a fine-tuned DistilBERT model trained on joint multi-task learning, plus spaCy for clause segmentation.",
      stack: ["Python", "FastAPI", "DistilBERT", "RoBERTa", "spaCy", "React"],
      stats: [
        { label: "F1-Score", value: "0.84" },
        { label: "Fewer Parameters", value: "40%" },
        { label: "Input Modes", value: "3" },
      ],
      overview:
        "Final-year flagship project: a full-stack web app that detects emotion-cause pairs in sarcastic and literal text alike, published at the ICOEI International Conference 2026 (IEEE).",
      problem:
        "Standard emotion-cause extraction models break down on sarcastic text, where the literal sentiment contradicts the intended meaning — a gap that matters for anything reading real human language at scale.",
      research:
        "Benchmarked joint multi-task architectures against pipeline approaches, landing on a fine-tuned DistilBERT core with a dedicated RoBERTa sarcasm-detection head to preserve accuracy while cutting parameter count.",
      development:
        "Built the inference pipeline in FastAPI, clause segmentation with spaCy, and a React + Vite frontend with three distinct input modes. Deployed the live demo on Render and Netlify.",
      links: {
        live: "https://ecpe.netlify.app/",
        paper: "https://ieeexplore.ieee.org/document/11542069",
      },
      credit: "with Karthikeyan K & Muthu Krishnan V · mentored by Latha R",
    },
    {
      id: "sniffer",
      title: "Network Packet Sniffer & Intrusion Detector",
      category: "Cybersecurity",
      quad: "q-develop",
      image: "assets/net.png",
      description:
        "A real-time traffic monitor and intrusion detector built in Python with a Tkinter interface, secured behind OTP authentication.",
      stack: ["Python", "Tkinter", "Networking"],
      stats: [
        { label: "Auth", value: "OTP" },
        { label: "Monitoring", value: "Real-time" },
      ],
      overview: "Desktop tool for real-time packet monitoring and intrusion detection.",
      problem: "Wanted hands-on visibility into how packet-level traffic reveals intrusion patterns.",
      research: "Grew directly out of an Ethical Hacking internship using Wireshark, Nmap, and Burp Suite.",
      development: "Python + Tkinter desktop app with OTP-gated access and live traffic visualization.",
      links: { live: "#", paper: null },
      credit: "Team Work",
    },
  ];

  // Builds the "View the design" / "View the paper" button markup for a project.
  // UI/UX Design projects get "View the design"; the Emotion-Cause Pair Extraction
  // project gets "View the paper" instead. All other projects are left untouched.
  function projectButtonHTML(p) {
    let label = null;
    let href = null;

    if (p.category === "UI / UX Design") {
      label = "View the design";
      href = p.links && p.links.live ? p.links.live : "#";
    } else if (p.id === "ecpe") {
      label = "View the paper";
      href = p.links && p.links.paper ? p.links.paper : "#";
    }

    if (!label) return "";

    const isExternal = /^https?:\/\//.test(href);
    const targetAttrs = isExternal ? `target="_blank" rel="noopener"` : "";

    return `
      <a href="${href}" ${targetAttrs} class="project-btn inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/15 font-display text-sm w-fit">
        <span>${label}</span> <span class="btn-arrow">→</span>
      </a>
    `;
  }

  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  PROJECTS.forEach((p, i) => {
    const alt = i % 2 === 1;
    const card = document.createElement("article");
    card.className = `project-card group relative grid md:grid-cols-2 gap-8 md:gap-14 items-center py-14 md:py-20 border-b border-white/5 ${
      alt ? "md:[direction:rtl]" : ""
    }`;
    card.setAttribute("data-reveal", "up");

    card.innerHTML = `
      <div class="relative aspect-[4/3] rounded-2xl overflow-hidden glass" style="direction:ltr">
        <div class="absolute inset-0 bg-gradient-to-br from-[var(--blue)]/25 via-transparent to-[var(--violet)]/25 opacity-70 group-hover:opacity-100 transition-opacity duration-500"></div>
        <img src="${p.image}" alt="${p.title}" class="absolute inset-0 w-full h-full object-cover" />
        <div class="absolute bottom-4 left-4 quad-mark ${p.quad}"><span></span><span></span><span></span><span></span></div>
      </div>
      <div style="direction:ltr">
        <span class="text-xs tracking-[0.2em] text-[var(--muted)] uppercase">${p.category}</span>
        <h3 class="font-display text-3xl md:text-4xl mt-3 mb-4 group-hover:text-gradient transition-all">${p.title}</h3>
        <p class="text-[var(--muted)] leading-relaxed mb-5 max-w-md">${p.description}</p>
        <div class="flex flex-wrap gap-2 mb-6">
          ${p.stack
            .map(
              (t) =>
                `<span class="text-xs px-3 py-1 rounded-full border border-white/10 text-[var(--muted)]">${t}</span>`
            )
            .join("")}
        </div>
        ${projectButtonHTML(p)}
      </div>
    `;

    grid.appendChild(card);
  });
})();
