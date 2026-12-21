// 1. Cursor-following ambient glow
const cursorGlow = document.getElementById("cursorGlow");
if (cursorGlow && window.matchMedia("(pointer: fine)").matches) {
  window.addEventListener("pointermove", (e) => {
    cursorGlow.style.left = `${e.clientX}px`;
    cursorGlow.style.top = `${e.clientY}px`;
  });
}

// 2. Dark / Light Theme Toggle
const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme) root.setAttribute("data-theme", savedTheme);

themeToggle?.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("portfolio-theme", next);
});

// 3. Scroll Reveal Observer
const revealEls = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);
revealEls.forEach((el) => observer.observe(el));

// 4. Interactive 3D Card Tilt & Glare
if (window.matchMedia("(pointer: fine)").matches) {
  document.querySelectorAll(".tilt-card").forEach((card) => {
    const glare = card.querySelector(".tilt-glare");

    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateY = ((x / rect.width) - 0.5) * 7;
      const rotateX = ((y / rect.height) - 0.5) * -7;

      card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
      if (glare) {
        glare.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(56, 189, 248, 0.14), transparent 60%)`;
      }
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

// 5. Project Category Filter
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;

    projectCards.forEach((card) => {
      const categories = card.dataset.category || "";
      const match = filter === "all" || categories.includes(filter);
      card.classList.toggle("hidden", !match);
    });
  });
});

// 6. Case Study Modal Data (All 8 Sites)
const caseStudies = {
  mseaa: {
    category: "Client Site · Alumni Association Portal",
    title: "NTU MSEAA Alumni Portal",
    url: "https://www.mseaa.org/",
    summary:
      "Web portal updates and component architecture for Nanyang Technological University's Materials Science & Engineering Alumni Association.",
    deliverables: [
      "Structured alumni statistics, Executive Committee (2025–2027) grid, and upcoming/past events showcase",
      "Integrated Resources, Mentoring, and Fund Raising links with responsive image centering",
      "Streamlined direct contact routing and newsletter/inquiry form layout"
    ],
    tags: ["Client Site", "HTML/CSS/JS", "Responsive UI"]
  },
  huplok: {
    category: "Client Site · Restaurant & Heritage Brand",
    title: "Hup Lok Singapore",
    url: "https://www.huplok.sg/",
    summary:
      "Brand storytelling and local-search website for a three-generation Teochew sliced fish soup restaurant located at 725 Havelock Rd, Singapore.",
    deliverables: [
      "Heritage story sections with clear conversion CTAs for Menu, Order Takeout, and Reserve Now",
      "Embedded Google Maps location, opening hours, and WhatsApp direct support link",
      "Mobile-first readability, local SEO optimization, and Search Console verification"
    ],
    tags: ["Client Site", "Local SEO", "GSC", "Responsive UI"]
  },
  sgnomad: {
    category: "Photography Portfolio & Custom UI",
    title: "SG Nomad Photographer",
    url: "https://sgnomadphotographer.com/",
    summary:
      "Executed a full WordPress revamp featuring a camera viewfinder HUD hero, live telemetry overlay, and smooth scrolling interactions.",
    deliverables: [
      "Camera viewfinder HUD hero with mouse-tracking telemetry",
      "Custom site pre-loader and responsive Elementor/PHP header & footer architecture",
      "3D interactive gallery cards and mobile layout optimization"
    ],
    tags: ["WordPress", "Custom PHP", "CSS3", "Vanilla JS"]
  },
  wanderbites: {
    category: "Food & Travel Editorial",
    title: "Wander Bites",
    url: "https://wanderbitesblog.com/",
    summary:
      "Engineered an editorial food and travel blog in WordPress with a custom expandable search header, highlighted search results, and dynamic archives.",
    deliverables: [
      "Custom [wb_header] and [wb_archive] PHP shortcodes with expandable search",
      "Live keyword underlining across search results and mobile drawer navigation",
      "Homepage visual hierarchy revamp with vibrant editorial color direction"
    ],
    tags: ["WordPress", "PHP Shortcodes", "JS", "UI Design"]
  },
  anniversary: {
    category: "Dining Guide & PageSpeed Optimization",
    title: "Anniversary Dinners SG",
    url: "https://anniversarydinners.sg/",
    summary:
      "Built a curated Singapore dining directory using WPCode shortcodes, floating table-of-contents navigation, PageSpeed tuning, and Google Search Console SEO.",
    deliverables: [
      "Interactive category archive shortcode ([ad_archive_page]) and floating H2 sidebar TOC",
      "Mobile responsiveness fixes, custom pre-loader, and brand favicon integration",
      "Google Search Console indexing and PageSpeed Insights tuning"
    ],
    tags: ["WordPress", "WPCode", "PageSpeed", "GSC"]
  },
  koreanfood: {
    category: "Niche Culinary Portal",
    title: "Best Korean Food SG",
    url: "https://bestkoreanfood.sg/",
    summary:
      "Developed a search-optimized culinary portal with modular PHP templates, sticky sidebar TOC navigation, and structured restaurant roundups built for technical SEO.",
    deliverables: [
      "Custom WordPress PHP shortcodes for article headers and curated restaurant lists",
      "Sticky H2 table-of-contents navigation for long-form dining guides",
      "Connected and verified XML sitemaps in Google Search Console"
    ],
    tags: ["WordPress", "Custom PHP", "Technical SEO"]
  },
  vivocity: {
    category: "Local Mall & Lifestyle Directory",
    title: "VivoCity Guide SG",
    url: "https://vivocityguide.com.sg/",
    summary:
      "Created a WordPress retail and dining directory organizing stores, restaurants, and visitor tips for Singapore's largest shopping mall with strong information architecture and local SEO.",
    deliverables: [
      "Clear category taxonomy for retail, dining, and family entertainment guides",
      "Responsive mobile-first reading layout for on-the-go mall visitors",
      "On-page SEO metadata and internal linking structure"
    ],
    tags: ["WordPress", "UI Architecture", "Local SEO"]
  },
  wheretostay: {
    category: "Hospitality & Neighborhood Guide",
    title: "Where To Stay SG",
    url: "https://wheretostay.sg/",
    summary:
      "Built a responsive accommodation and neighborhood comparison guide optimized for fast mobile rendering, high readability, and Core Web Vitals.",
    deliverables: [
      "Scannable district comparison layouts and structured hotel roundups",
      "Fast-loading image optimization and clean typography hierarchy",
      "Search-engineered content templates for high-intent travel queries"
    ],
    tags: ["WordPress", "Responsive Design", "Core Web Vitals"]
  }
};

const modal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");

document.querySelectorAll(".card-link").forEach((btn) => {
  btn.addEventListener("click", () => {
    const data = caseStudies[btn.dataset.project];
    if (!data || !modal) return;

    document.getElementById("modalCategory").textContent = data.category;
    document.getElementById("modalTitle").textContent = data.title;
    document.getElementById("modalSummary").textContent = data.summary;
    document.getElementById("modalLiveUrl").href = data.url;

    const list = document.getElementById("modalList");
    list.innerHTML = data.deliverables.map((item) => `<li>${item}</li>`).join("");

    const tags = document.getElementById("modalTags");
    tags.innerHTML = data.tags.map((tag) => `<li>${tag}</li>`).join("");

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });
});

function closeModal() {
  modal?.classList.remove("open");
  modal?.setAttribute("aria-hidden", "true");
}

modalClose?.addEventListener("click", closeModal);
modal?.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

// 7. One-Click Email Copy
const copyBtn = document.getElementById("copyEmailBtn");
copyBtn?.addEventListener("click", async () => {
  const email = copyBtn.dataset.email;
  if (!email) return;
  await navigator.clipboard.writeText(email);
  const original = copyBtn.textContent;
  copyBtn.textContent = "Copied to Clipboard!";
  setTimeout(() => (copyBtn.textContent = original), 2000);
});