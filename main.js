{
  // ---------------------------------------------------------------
  // Edit your links here. Leave a value empty ("") to hide that link.
  // ---------------------------------------------------------------
  const LINKS = {
    email: "hanuunfadhila@gmail.com",
    linkedin: "https://id.linkedin.com/in/fatiya-hanun-fadhila-42333b253",
    ieee: "https://ieeexplore.ieee.org/author/590135546973603",
    github: "https://github.com/fatiyahanun",
    cv: "", // e.g. "assets/CV-Fatiya-Hanun-Fadhila.pdf" (upload a version without your phone number)
  };

  // Projects. "shot" is the file name in assets/work/ (desktop = NAME.jpg, mobile = NAME-mobile.jpg),
  // captured as full-page screenshots so they can scroll inside the frames.
  // Leave "shot" empty to show a placeholder frame.
  const PROJECTS = [
    {
      title: "Ortax.org & Data Center",
      domain: "ortax.org",
      shot: "ortax",
      what: "Tax media, education, and community platform with a database of tax regulations and court rulings.",
      points: [
        "Delivered the facelift of the portal and Data Center to the new design system, including the reader for regulations, tax treaties, and court decisions.",
        "Built Event & Webinar pages, the Glosarium, in-app Feature Guide tours, and notifications.",
        "Optimized for mobile and tablet: a mobile-friendly document reader, navigation drawers, bottom-sheet panels, and card views for reference data.",
      ],
      stack: ["React 19", "React Router 8 SSR", "Tailwind CSS", "shadcn/ui", "Mantine", "TanStack Query", "Zustand", "Playwright"],
    },
    {
      title: "BS Advisory",
      domain: "bsadvisory.com",
      shot: "bsadvisory",
      what: "Corporate website for Bhinneka Sentra Advisory, a registered tax consulting and legal advisory firm.",
      points: [
        "Redesigned 12 pages with a shared layout, responsive mega-menu, and light/dark mode built on design tokens.",
        "Multilingual site in six languages, with Events and Insights pulled from the Pajak101 and Betta CMS APIs.",
        "Transfer Pricing Documentation checker based on PMK 172/2023, a pure TypeScript engine with 39 unit tests.",
        "Company Profile viewer with Slide, Flipbook, and Reader modes; releases v1.6.0 to v1.8.1 via GitLab.",
      ],
      stack: ["React 19", "React Router 8", "Tailwind CSS", "Mantine", "i18n", "OpenCC", "Vidstack", "Playwright"],
    },
    {
      title: "Integral Data Prima",
      domain: "integraldp.co.id",
      shot: "integraldp",
      what: "Corporate website presenting the company's tax technology products: PajakExpress, Ortax, TaxBase X, Pajak101, and BS Advisory.",
      points: [
        "Took the site from design prototype to production with responsive layouts and reusable components.",
        "Set up SEO metadata, Open Graph tags, robots, sitemap, and a custom 404 page.",
        "Ran visual regression tests with Playwright and pixelmatch across 11 viewport widths, 320 to 1920 px.",
      ],
      stack: ["React 19", "React Router 8", "Vite", "CSS", "Playwright", "pixelmatch"],
    },
    {
      title: "Fastconsult",
      domain: "fastconsult.id",
      shot: "fastconsult",
      what: "Website for a tax consulting service, 16 pages with static prerendering.",
      points: [
        "\"Request a Quote\" form validated with Zod and sent straight to the CRM, with honeypot spam protection.",
        "QR-based page to verify who signed a document.",
      ],
      stack: ["React 19", "React Router 8 prerender", "Vite", "Tailwind CSS", "Zod"],
    },
  ];

  const EARLIER = [
    { title: "Real-time spectrum analyzer", text: "Web app for RF signal monitoring with RTL-SDR and PlutoSDR, streaming over WebSocket from a Flask backend.", stack: ["Python", "Flask", "WebSocket", "MySQL"] },
    { title: "Antenna alignment dashboard", text: "Live dashboard on an OrangePi showing SNR and power, alignment feedback, and remote SDR frequency control.", stack: ["Python", "Socket.IO", "GPS", "RTL-SDR"] },
    { title: "Satellite downlink monitoring", text: "The thesis behind the IEEE paper: real-time spectrum view, historical database, and data playback.", stack: ["Python", "Flask", "MySQL", "SDR"] },
    { title: "LearnHub and RND Task Manager", text: "Internal e-learning platform and project tracker with admin dashboards, access control, and progress reports.", stack: ["Laravel 10", "MySQL", "Bootstrap 5"] },
  ];

  const TIMELINE = [
    { when: "Feb 2026 – now", title: "Frontend Developer, PT Integral Data Prima (Ortax)", text: "Frontend for ortax.org, bsadvisory.com, integraldp.co.id, and fastconsult.id. GitLab Git Flow releases, Playwright end-to-end tests, ESLint, oxlint, and Prettier." },
    { when: "Oct 2025 – Jan 2026", title: "Junior Data Analyst, Telkominfra", text: "Resource optimization project with Telkomsel: analyzed network utilization with Python and SQL across MySQL, ClickHouse, and PostgreSQL; built Grafana dashboards and n8n workflows." },
    { when: "Mar 2025 – Jun 2025", title: "R&D Intern, PT Pasifik Satelit Nusantara", text: "Built the spectrum analyzer, antenna dashboard, LearnHub, and RND Task Manager." },
    { when: "Aug 2024 – Jan 2025", title: "Network Monitoring Center Intern, PT Pasifik Satelit Nusantara", text: "Monitored Ka-Band and VSAT systems for the SATRIA-1 satellite project, and automated Zabbix alerts to Telegram with Python." },
    { when: "2021 – 2025", title: "D4 Applied Electrical Engineering, Politeknik Negeri Jakarta", text: "Broadband Multimedia (Telecommunication) concentration, GPA 3.60/4.00." },
  ];

  const SKILLS = [
    ["languages", ["TypeScript", "JavaScript", "Python", "SQL", "PHP", "HTML", "CSS"]],
    ["frontend", ["React 19", "React Router 8", "Next.js 14", "Vite 7", "Tailwind CSS", "shadcn/ui", "Mantine", "Radix UI", "MUI"]],
    ["libraries", ["TanStack Query", "TanStack Table", "Zustand", "React Hook Form", "Zod", "i18n", "Storybook"]],
    ["web", ["Responsive design", "SEO", "Open Graph", "REST API"]],
    ["testing", ["Playwright E2E", "Visual regression", "pixelmatch", "node:test"]],
    ["tooling", ["Git", "GitLab Git Flow", "pnpm workspaces", "ESLint", "oxlint", "Prettier", "Linux", "Claude Code"]],
    ["data", ["MySQL", "PostgreSQL", "ClickHouse", "Grafana", "Pandas", "NumPy"]],
    ["backend", ["Flask", "Socket.IO", "Laravel 10"]],
  ];

  // Words typed into the hero sentence: "I build ___ websites"
  const ROTOR = ["responsive", "multilingual", "SEO-ready", "well-tested", "accessible"];

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const tags = (list) => `<div class="tags">${list.map((t) => `<span>${esc(t)}</span>`).join("")}</div>`;

  const frame = (p) => `
    <figure class="stage">
      <div class="browser">
        <div class="chrome"><i></i><i></i><i></i><span>${esc(p.domain)}</span></div>
        <div class="shot">${p.shot
          ? `<img src="assets/work/${p.shot}.jpg" alt="${esc(p.domain)} on desktop" width="1440" height="3600" loading="lazy">`
          : `<div class="empty"><div><b>${esc(p.domain)}</b><small>16-page tax consulting website</small></div></div>`}</div>
      </div>
      ${p.shot ? `<div class="phone"><div class="shot"><img src="assets/work/${p.shot}-mobile.jpg" alt="${esc(p.domain)} on mobile" width="780" height="5200" loading="lazy"></div></div>` : ""}
    </figure>`;

  document.getElementById("projects").innerHTML = PROJECTS.map((p, i) => `
    <article class="project rv" id="p-${i}">
      <div>
        <p class="num">0${i + 1} / ${esc(p.domain)}</p>
        <h3>${esc(p.title)}</h3>
        <p class="what">${esc(p.what)}</p>
        <ul>${p.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        ${tags(p.stack)}
        <a class="visit" href="https://${p.domain}" target="_blank" rel="noopener">Visit ${esc(p.domain)} ↗</a>
      </div>
      ${frame(p)}
    </article>`).join("");

  document.getElementById("earlier").innerHTML = EARLIER.map((e) => `
    <article class="rv"><h3>${esc(e.title)}</h3><p>${esc(e.text)}</p>${tags(e.stack)}</article>`).join("");

  document.getElementById("timeline").innerHTML = TIMELINE.map((t) => `
    <li class="rv"><p class="when">${esc(t.when)}</p><div><h3>${esc(t.title)}</h3><p class="sub">${esc(t.text)}</p></div></li>`).join("");

  // skills.ts, with simple syntax colouring
  const S = (cls, t) => `<span class="${cls}">${esc(t)}</span>`;
  document.getElementById("skills-code").innerHTML =
    `${S("k", "export const")} ${S("n", "skills")} ${S("c", "=")} {\n` +
    SKILLS.map(([k, list]) => `<span class="ln">  ${S("p", k)}: [${list.map((x) => S("s", `"${x}"`)).join(", ")}],</span>`).join("") +
    `}; ${S("c", "// always learning")}`;

  // Links
  document.querySelectorAll("[data-link]").forEach((a) => {
    const key = a.dataset.link;
    const value = LINKS[key];
    const holder = a.closest("li") || a;
    holder.hidden = !value;
    a.hidden = !value;
    if (!value) return;
    a.href = key === "email" ? `mailto:${value}` : value;
  });
  document.getElementById("year").textContent = new Date().getFullYear();

  const copyBtn = document.getElementById("copy");
  copyBtn.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(LINKS.email); copyBtn.textContent = "Copied ✓"; }
    catch { copyBtn.textContent = "Select & copy"; }
    setTimeout(() => (copyBtn.textContent = "Copy"), 1800);
  });

  // Hero code editor that types itself
  const TOKENS = [
    ["k", "const"], ["n", " hanun "], ["c", "= "], ["n", "{\n"],
    ["p", "  role"], ["n", ": "], ["s", "\"Frontend Developer\""], ["n", ",\n"],
    ["p", "  team"], ["n", ": "], ["s", "\"Ortax · IT Dev & Ops\""], ["n", ",\n"],
    ["p", "  stack"], ["n", ": ["], ["s", "\"React 19\""], ["n", ", "], ["s", "\"TypeScript\""], ["n", ", "], ["s", "\"Vite\""], ["n", "],\n"],
    ["p", "  ships"], ["n", ": "], ["s", "\"responsive, multilingual, tested\""], ["n", ",\n"],
    ["p", "  research"], ["n", ": "], ["s", "\"IEEE TIME-E 2025\""], ["n", ",\n"],
    ["n", "};"],
  ];
  const codeEl = document.querySelector("#code code");
  if (reduce) {
    codeEl.innerHTML = TOKENS.map(([c, t]) => S(c, t)).join("");
  } else {
    let ti = 0, ci = 0, html = "";
    const tick = () => {
      if (ti >= TOKENS.length) { setTimeout(() => { ti = 0; ci = 0; html = ""; tick(); }, 6000); return; }
      const [cls, text] = TOKENS[ti];
      ci++;
      codeEl.innerHTML = html + S(cls, text.slice(0, ci));
      if (ci >= text.length) { html += S(cls, text); ti++; ci = 0; }
      setTimeout(tick, text[ci - 1] === "\n" ? 140 : 26 + Math.random() * 40);
    };
    setTimeout(tick, 500);
  }

  // Rotating word in the hero sentence
  const rotor = document.getElementById("rotor");
  if (!reduce) {
    let wi = 0, len = ROTOR[0].length, dir = -1;
    const step = () => {
      const w = ROTOR[wi];
      len += dir;
      rotor.textContent = w.slice(0, len);
      if (dir < 0 && len === 0) { wi = (wi + 1) % ROTOR.length; dir = 1; }
      else if (dir > 0 && len === ROTOR[wi].length) { dir = -1; return setTimeout(step, 2200); }
      setTimeout(step, dir < 0 ? 45 : 85);
    };
    setTimeout(step, 2600);
  }

  // Count-up numbers
  const countUp = (el) => {
    const end = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0), t0 = performance.now();
    const run = (t) => {
      const k = Math.min((t - t0) / 1400, 1), e = 1 - (1 - k) ** 3;
      el.textContent = (end * e).toFixed(dec);
      if (k < 1) requestAnimationFrame(run);
    };
    requestAnimationFrame(run);
  };

  // Spectrum trace inside the research card
  const svg = document.getElementById("trace");
  const line = document.getElementById("trace-line");
  {
    const W = 1200, H = 120, N = 240;
    let seed = 7;
    const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const peaks = [
      { at: 0.14, h: 0.5, w: 0.012 }, { at: 0.38, h: 0.85, w: 0.016 }, { at: 0.43, h: 0.35, w: 0.008 },
      { at: 0.66, h: 0.62, w: 0.014 }, { at: 0.86, h: 0.3, w: 0.01 },
    ];
    const pts = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      let v = 0.06 + rand() * 0.06;
      for (const p of peaks) v += p.h * Math.exp(-((t - p.at) ** 2) / (2 * p.w * p.w));
      pts.push([t * W, H - 4 - Math.min(v, 0.95) * (H - 8)]);
    }
    const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
    line.setAttribute("d", d);
    document.getElementById("trace-fill").setAttribute("d", `${d} L${W} ${H} L0 ${H} Z`);
    if (!reduce) {
      const len = line.getTotalLength();
      line.style.strokeDasharray = len;
      line.style.strokeDashoffset = len;
    }
  }

  // ---- At-a-glance cards ----
  // 1) Site chips: click to jump to that project and flash it
  document.getElementById("site-chips").innerHTML = PROJECTS.map((p, i) =>
    `<button type="button" style="--i:${i}" data-p="${i}">${esc(p.domain)}</button>`).join("");
  document.getElementById("site-chips").addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    const card = document.getElementById(`p-${btn.dataset.p}`);
    card.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    card.classList.remove("flash"); void card.offsetWidth; card.classList.add("flash");
  });

  // 2) Greeting in the six site languages (Simplified -> Traditional via OpenCC on the real site)
  const LANGS = [
    ["ID", "id", "Selamat datang"], ["EN", "en", "Welcome"], ["JA", "ja", "ようこそ"],
    ["KO", "ko", "환영합니다"], ["ZH-CN", "zh-Hans", "欢迎光临"], ["ZH-TW", "zh-Hant", "歡迎光臨"],
  ];
  const hello = document.getElementById("hello");
  const langBox = document.getElementById("lang-chips");
  langBox.innerHTML = LANGS.map(([c], i) => `<button type="button" data-l="${i}" aria-label="Show greeting in ${c}">${c}</button>`).join("");
  let li = 0, langTimer = 0;
  const showLang = (i) => {
    li = i;
    const [, code, word] = LANGS[i];
    hello.textContent = word; hello.lang = code;
    if (!reduce) { hello.classList.remove("swap"); void hello.offsetWidth; hello.classList.add("swap"); }
    langBox.querySelectorAll("button").forEach((b, j) => b.classList.toggle("on", j === i));
  };
  const autoLang = () => { clearInterval(langTimer); if (!reduce) langTimer = setInterval(() => showLang((li + 1) % LANGS.length), 1900); };
  langBox.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (btn) { showLang(+btn.dataset.l); autoLang(); }
  });
  showLang(0); autoLang();

  // 3) Spectrum bars for the paper card
  {
    const bars = [];
    for (let i = 0; i < 28; i++) {
      const t = i / 27;
      const v = 0.18 + 0.75 * Math.exp(-((t - 0.32) ** 2) / 0.006) + 0.5 * Math.exp(-((t - 0.7) ** 2) / 0.01) + ((i * 37) % 11) / 60;
      bars.push(`<i style="--h:${Math.min(100, Math.round(v * 100))}%;--d:${-(i % 7) * 0.23}s"></i>`);
    }
    document.getElementById("eq").innerHTML = bars.join("");
  }

  // 4) Tilt + spotlight that follows the pointer
  if (!reduce && matchMedia("(hover: hover)").matches) {
    document.querySelectorAll(".fig").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        card.style.setProperty("--mx", `${x * 100}%`);
        card.style.setProperty("--my", `${y * 100}%`);
        card.style.setProperty("--rx", `${(0.5 - y) * 8}deg`);
        card.style.setProperty("--ry", `${(x - 0.5) * 10}deg`);
      });
      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      });
    });
  }

  // Reveal on scroll, plus count-up and trace drawing when they come into view
  const items = document.querySelectorAll(".rv");
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("in"));
  } else {
    const revealer = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        el.classList.add("in");
        el.querySelectorAll("[data-count]").forEach(countUp);
        if (el.contains(svg)) svg.classList.add("draw");
        revealer.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    items.forEach((el, i) => {
      el.style.transitionDelay = `${(i % 4) * 70}ms`;
      revealer.observe(el);
    });
  }

  // Scroll progress bar and active nav link
  const bar = document.getElementById("progress");
  const navLinks = [...document.querySelectorAll(".top nav a")];
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href")));
  let ticking = false;
  const onScroll = () => {
    const h = document.documentElement;
    bar.style.transform = `scaleX(${h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)})`;
    let cur = -1;
    sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < 140) cur = i; });
    navLinks.forEach((a, i) => a.classList.toggle("on", i === cur));
    ticking = false;
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();
}
