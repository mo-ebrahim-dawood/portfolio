/* Renders the portfolio from window.SITE (js/content.js) and wires up interactions. */
(function () {
  "use strict";

  const SITE = window.SITE;
  const BRAND = window.BRAND_ICONS || {};
  const GLYPH = window.GLYPHS || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  root.classList.add("js");

  const esc = (str) =>
    String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  /* ── Icons ─────────────────────────────────────────────── */
  function icon(name) {
    if (BRAND[name]) return `<svg viewBox="0 0 24 24" class="ico fill" aria-hidden="true"><path d="${BRAND[name]}"/></svg>`;
    if (GLYPH[name]) return `<svg viewBox="0 0 24 24" class="ico" aria-hidden="true">${GLYPH[name]}</svg>`;
    return `<svg viewBox="0 0 24 24" class="ico" aria-hidden="true"><circle cx="12" cy="12" r="4"/></svg>`;
  }
  $$("svg[data-brand]").forEach((svg) => {
    const d = BRAND[svg.dataset.brand];
    if (d) svg.innerHTML = `<path d="${d}"/>`;
  });

  /* ── Interests ─────────────────────────────────────────── */
  $("#interests").innerHTML = SITE.interests.map((i) => `<li>${esc(i)}</li>`).join("");

  /* ── Skills ────────────────────────────────────────────── */
  $("#skill-groups").innerHTML = SITE.skills
    .map(
      (g) => `
      <section class="skill-group reveal" aria-label="${esc(g.group)}">
        <h3>${esc(g.group)}</h3>
        <ul class="tiles">
          ${g.items
            .map(
              (s) => `<li class="tile">${icon(s.icon)}<span class="tile-name">${esc(s.name)}</span>${
                s.note ? `<span class="tile-note">${esc(s.note)}</span>` : ""
              }</li>`
            )
            .join("")}
        </ul>
      </section>`
    )
    .join("");

  /* ── Architecture diagrams ─────────────────────────────── */
  const NODE_H = 56;
  let diagramCount = 0;

  function diagramSVG(d, title) {
    const id = `dg${++diagramCount}`;
    const nodes = Object.fromEntries(d.nodes.map((n) => [n.id, { w: 130, ...n }]));
    const edges = d.edges
      .map(([a, b, label]) => {
        const A = nodes[a], B = nodes[b];
        if (!A || !B) return "";
        const acx = A.x + A.w / 2, acy = A.y + NODE_H / 2;
        const bcx = B.x + B.w / 2, bcy = B.y + NODE_H / 2;
        let path, lx, ly;
        if (Math.abs(acy - bcy) < NODE_H) {
          // side by side → horizontal
          const right = bcx > acx;
          const x1 = right ? A.x + A.w : A.x;
          const x2 = right ? B.x : B.x + B.w;
          const x2a = right ? x2 - 3 : x2 + 3;
          if (acy === bcy) path = `M${x1} ${acy}H${x2a}`;
          else { const mx = (x1 + x2) / 2; path = `M${x1} ${acy}H${mx}V${bcy}H${x2a}`; }
          lx = (x1 + x2) / 2; ly = Math.min(acy, bcy) - 9;
        } else {
          // stacked → vertical elbow
          const down = bcy > acy;
          const y1 = down ? A.y + NODE_H : A.y;
          const y2 = down ? B.y : B.y + NODE_H;
          const y2a = down ? y2 - 3 : y2 + 3;
          const my = (y1 + y2) / 2;
          path = Math.abs(acx - bcx) < 2 ? `M${acx} ${y1}V${y2a}` : `M${acx} ${y1}V${my}H${bcx}V${y2a}`;
          lx = bcx + 8; ly = (my + y2) / 2 + 4;
        }
        const anchor = Math.abs(acy - bcy) < NODE_H ? "middle" : "start";
        return `<path class="dg-edge" d="${path}" marker-end="url(#${id}-arrow)"/>${
          label ? `<text class="dg-elabel" x="${lx}" y="${ly}" text-anchor="${anchor}">${esc(label)}</text>` : ""
        }`;
      })
      .join("");
    const boxes = d.nodes
      .map((n0) => {
        const n = nodes[n0.id];
        const cx = n.x + n.w / 2;
        return `<g class="dg-node${n.accent ? " is-accent" : ""}">
          <rect x="${n.x}" y="${n.y}" width="${n.w}" height="${NODE_H}" rx="9"/>
          <text class="dg-label" x="${cx}" y="${n.y + (n.sub ? 24 : 33)}" text-anchor="middle">${esc(n.label)}</text>
          ${n.sub ? `<text class="dg-sub" x="${cx}" y="${n.y + 42}" text-anchor="middle">${esc(n.sub)}</text>` : ""}
        </g>`;
      })
      .join("");
    return `<svg class="diagram" viewBox="0 0 560 ${d.height}" role="img" aria-label="${esc(title)} architecture diagram">
      <defs><marker id="${id}-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z"/></marker></defs>
      ${edges}${boxes}</svg>`;
  }

  /* ── Projects ──────────────────────────────────────────── */
  const repoUrl = (p) => `${SITE.links.github}/${p.repo}`;
  const ghIcon = icon("github");

  $("#project-grid").innerHTML = SITE.projects
    .map(
      (p, i) => `
      <article class="project reveal" data-category="${esc(p.category)}" data-id="${esc(p.id)}">
        <button class="project-preview" type="button" data-open="${esc(p.id)}" aria-label="Open case study: ${esc(p.title)}">
          ${diagramSVG(p.diagram, p.title)}
          <span class="preview-hint">View case study →</span>
        </button>
        <div class="project-body">
          <p class="project-meta">
            <span>${String(i + 1).padStart(2, "0")} · ${esc(p.category)}</span>
            ${p.status ? `<span class="badge">${esc(p.status)}</span>` : ""}
          </p>
          <h3>${esc(p.title)}</h3>
          <p class="project-summary">${esc(p.summary)}</p>
          <ul class="stack-row" aria-label="Technologies">
            ${p.stack.map((s) => `<li title="${esc(s.name)}">${icon(s.icon)}<span>${esc(s.name)}</span></li>`).join("")}
          </ul>
          <div class="project-actions">
            <button class="btn btn-primary btn-sm" type="button" data-open="${esc(p.id)}">Case study</button>
            <a class="btn btn-ghost btn-sm" href="${repoUrl(p)}" target="_blank" rel="noopener noreferrer">${ghIcon}Source code</a>
            <span class="updated" data-repo="${esc(p.repo)}"></span>
          </div>
        </div>
      </article>`
    )
    .join("");

  // Filters
  $$(".filter").forEach((btn) =>
    btn.addEventListener("click", () => {
      const f = btn.dataset.filter;
      $$(".filter").forEach((b) => {
        const on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      let shown = 0;
      $$(".project").forEach((card) => {
        card.hidden = f !== "all" && card.dataset.category !== f;
        if (!card.hidden) shown++;
      });
      $("#filter-status").textContent = `${shown} project${shown === 1 ? "" : "s"} shown`;
    })
  );

  /* ── Case study dialog ─────────────────────────────────── */
  const dialog = $("#case");
  let lastOpener = null;

  function openCase(id, opener) {
    const p = SITE.projects.find((x) => x.id === id);
    if (!p) return;
    lastOpener = opener;
    $("#case-kicker").textContent = [p.category, p.status].filter(Boolean).join(" · ");
    $("#case-title").textContent = p.title;
    $("#case-body").innerHTML = `
      <p class="case-summary">${esc(p.summary)}</p>
      <div class="case-section">
        <h3>The problem</h3>
        <p>${esc(p.context)}</p>
      </div>
      ${
        p.evolution
          ? `<div class="case-section"><h3>How it evolved</h3><ol class="evolution">${p.evolution
              .map((e, i) => `<li><span>v${i + 1}</span>${esc(e)}</li>`)
              .join("")}</ol></div>`
          : ""
      }
      <div class="case-section">
        <h3>Architecture</h3>
        <div class="diagram-wrap">${diagramSVG(p.diagram, p.title)}</div>
      </div>
      <div class="case-cols">
        <div class="case-section">
          <h3>Features</h3>
          <ul class="ticks">${p.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
        </div>
        <div class="case-section">
          <h3>Engineering notes</h3>
          <ul class="ticks">${p.notes.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
        </div>
      </div>
      <div class="case-section">
        <h3>Technology stack</h3>
        <ul class="stack-row stack-row-lg">${p.stack
          .map((s) => `<li>${icon(s.icon)}<span>${esc(s.name)}</span></li>`)
          .join("")}</ul>
      </div>
      <div class="case-foot">
        <a class="btn btn-primary" href="${repoUrl(p)}" target="_blank" rel="noopener noreferrer">${ghIcon}View on GitHub</a>
        <span class="updated" data-repo="${esc(p.repo)}"></span>
      </div>`;
    paintUpdated();
    dialog.showModal();
    $("#case-body").scrollTop = 0;
    dialog.querySelector(".case-inner").scrollTop = 0;
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-open]");
    if (btn) openCase(btn.dataset.open, btn);
  });
  $("#case-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close(); // click on backdrop
  });
  dialog.addEventListener("close", () => {
    document.body.classList.remove("no-scroll");
    lastOpener && lastOpener.focus();
  });
  dialog.addEventListener("cancel", () => document.body.classList.remove("no-scroll"));
  new MutationObserver(() => document.body.classList.toggle("no-scroll", dialog.open)).observe(dialog, {
    attributes: true,
    attributeFilter: ["open"],
  });

  /* ── Roadmap & exploring ───────────────────────────────── */
  const STATUS = { done: "Completed", current: "Current focus", next: "Upcoming", goal: "Long-term goal" };
  $("#roadmap").innerHTML = SITE.roadmap
    .map(
      (r) => `<li class="step is-${r.status}">
        <span class="step-dot" aria-hidden="true"></span>
        <span class="step-status">${STATUS[r.status] || ""}</span>
        <span class="step-title">${esc(r.title)}</span>
        ${r.detail ? `<span class="step-detail">${esc(r.detail)}</span>` : ""}
      </li>`
    )
    .join("");

  $("#explore-grid").innerHTML = SITE.exploring
    .map(
      (x) => `<li class="explore reveal">${icon(x.icon)}<div><span class="tile-name">${esc(x.name)}</span>${
        x.note ? `<span class="tile-note">${esc(x.note)}</span>` : ""
      }</div></li>`
    )
    .join("");

  $("#courses").innerHTML = SITE.courses
    .map((c) => `<li><span class="course-title">${esc(c.title)}</span><span class="course-org">${esc(c.org)}</span></li>`)
    .join("");

  /* ── GitHub: last-updated dates (graceful if offline / rate-limited) ── */
  let repoData = null;
  function ago(iso) {
    const days = Math.floor((Date.now() - new Date(iso)) / 864e5);
    if (days < 1) return "today";
    if (days === 1) return "yesterday";
    if (days < 30) return `${days} days ago`;
    const m = Math.floor(days / 30);
    if (m < 12) return `${m} month${m > 1 ? "s" : ""} ago`;
    const y = Math.floor(m / 12);
    return `${y} year${y > 1 ? "s" : ""} ago`;
  }
  function paintUpdated() {
    if (!repoData) return;
    $$(".updated[data-repo]").forEach((el) => {
      const r = repoData[el.dataset.repo];
      if (r) el.textContent = `Updated ${ago(r.pushed_at)}`;
    });
  }
  async function loadGitHub() {
    const key = "gh-repos-v1";
    try {
      const cached = JSON.parse(sessionStorage.getItem(key) || "null");
      if (cached && Date.now() - cached.t < 36e5) return cached.d;
    } catch (e) {}
    const res = await fetch(`https://api.github.com/users/${SITE.github}/repos?per_page=100&sort=pushed`, {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!res.ok) throw new Error(res.status);
    const list = await res.json();
    const d = list
      .filter((r) => !r.fork)
      .map((r) => ({ name: r.name, pushed_at: r.pushed_at, language: r.language }));
    try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), d })); } catch (e) {}
    return d;
  }
  loadGitHub()
    .then((list) => {
      repoData = Object.fromEntries(list.map((r) => [r.name, r]));
      paintUpdated();
      const code = list.filter((r) => r.name !== SITE.github);
      if (code.length) $("#gh-meta").textContent = `${code.length} public repositories · last push ${ago(code[0].pushed_at)}`;
    })
    .catch(() => {});

  /* ── Theme ─────────────────────────────────────────────── */
  const themeBtn = $("#theme-toggle");
  function setTheme(t, save) {
    root.dataset.theme = t;
    themeBtn.setAttribute("aria-label", `Switch to ${t === "dark" ? "light" : "dark"} theme`);
    $('meta[name="theme-color"]').content = t === "dark" ? "#0a1120" : "#f5f8fb";
    if (save) try { localStorage.setItem("theme", t); } catch (e) {}
  }
  setTheme(root.dataset.theme || "dark", false);
  themeBtn.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark", true));

  /* ── Mobile menu ───────────────────────────────────────── */
  const menuBtn = $("#menu-toggle");
  const links = $("#nav-links");
  function setMenu(open) {
    links.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  menuBtn.addEventListener("click", () => setMenu(!links.classList.contains("is-open")));
  $$("a", links).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));

  /* ── Header shadow + active nav link ───────────────────── */
  const header = $(".site-header");
  const onScroll = () => header.classList.toggle("is-scrolled", scrollY > 8);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const navMap = new Map($$("a", links).map((a) => [a.getAttribute("href").slice(1), a]));
  const spy = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        navMap.forEach((a) => a.removeAttribute("aria-current"));
        const a = navMap.get(en.target.id === "learning" ? "direction" : en.target.id);
        if (a) a.setAttribute("aria-current", "true");
      }),
    { rootMargin: "-45% 0px -50% 0px" }
  );
  $$("main section[id]").forEach((s) => spy.observe(s));

  /* ── Reveal on scroll ──────────────────────────────────── */
  if (!reduceMotion && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-in");
            io.unobserve(en.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px" }
    );
    $$(".reveal").forEach((el) => io.observe(el));
  } else {
    $$(".reveal").forEach((el) => el.classList.add("is-in"));
  }

  /* ── Copy email & year ─────────────────────────────────── */
  $("#copy-email").addEventListener("click", async () => {
    const status = $("#copy-status");
    try {
      await navigator.clipboard.writeText(SITE.links.email);
      status.textContent = "Email address copied.";
    } catch (e) {
      status.textContent = SITE.links.email;
    }
    setTimeout(() => (status.textContent = ""), 3000);
  });
  $("#year").textContent = new Date().getFullYear();
})();
