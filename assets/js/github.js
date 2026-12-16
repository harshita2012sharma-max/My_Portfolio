/* Live GitHub data: repo grid, filters, search, language bars.
   Falls back to data/github-cache.json if the API is rate-limited or offline. */
(function () {
  const USER = "harshita2012sharma-max";
  const API = `https://api.github.com/users/${USER}/repos?per_page=100&sort=updated`;
  const CACHE_KEY = "gh-repos-v1";
  const CACHE_TTL = 1000 * 60 * 60; // 1 hour in localStorage
  const PAGE = 9;

  const LANG_COLORS = {
    "Python": "#D1D5DB",
    "Jupyter Notebook": "#E5E7EB",
    "HTML": "#7B838E",
    "C": "#AEB4BE",
    "JavaScript": "#E7EAEE",
    "Other": "#626B76"
  };

  const grid = document.querySelector("[data-repos]");
  const filtersEl = document.querySelector("[data-filters]");
  const searchEl = document.querySelector("[data-repo-search]");
  const moreBtn = document.querySelector("[data-repos-more]");
  const langsEl = document.querySelector("[data-langs]");
  if (!grid) return;

  // render only once the loader says so (keeps the loader's first seconds free of DOM work)
  const prep = new Promise((r) => (window.__loaderPrep ? r() : document.addEventListener("loader:prep", r, { once: true })));
  let doneRepos, doneContrib;
  window.__ghDone = Promise.all([new Promise((r) => (doneRepos = r)), new Promise((r) => (doneContrib = r))]);

  let repos = [];
  let state = { lang: "all", q: "", shown: PAGE };

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pretty = (name) => name.replace(/[-_]+/g, " ").replace(/\s+/g, " ").trim();
  const timeAgo = (iso) => {
    const d = (Date.now() - new Date(iso)) / 864e5;
    if (d < 1) return "today";
    if (d < 30) return `${Math.round(d)}d ago`;
    if (d < 365) return `${Math.round(d / 30)}mo ago`;
    return `${Math.round(d / 365)}y ago`;
  };

  async function load() {
    try {
      const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
      if (cached && Date.now() - cached.t < CACHE_TTL) return cached.data;
    } catch (_) { /* ignore */ }
    try {
      const res = await fetch(API, { headers: { Accept: "application/vnd.github+json" } });
      if (!res.ok) throw new Error(res.status);
      const data = await res.json();
      try { localStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), data })); } catch (_) { }
      return data;
    } catch (_) {
      const res = await fetch("data/github-cache.json");
      return res.json();
    }
  }

  function filtered() {
    const q = state.q.toLowerCase();
    return repos.filter((r) => {
      const lang = r.language || "Other";
      if (state.lang !== "all" && lang !== state.lang) return false;
      if (!q) return true;
      return (r.name + " " + (r.description || "") + " " + lang).toLowerCase().includes(q);
    });
  }

  function card(r) {
    const lang = r.language || "Other";
    return `
      <a class="repo" href="${esc(r.html_url)}" target="_blank" rel="noopener" data-cursor="view">
        <div class="repo__top">
          <svg viewBox="0 0 24 24"><path d="M4 4h11l5 5v11H4z"/><path d="M15 4v5h5"/></svg>
          <svg class="repo__ext" viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg>
        </div>
        <h3>${esc(pretty(r.name))}</h3>
        <p>${esc(r.description || "Source code and notebooks on GitHub.")}</p>
        <div class="repo__meta">
          <span class="repo__lang" style="--lang:${LANG_COLORS[lang] || LANG_COLORS.Other}">${esc(lang)}</span>
          ${r.stargazers_count ? `<span>★ ${r.stargazers_count}</span>` : ""}
          <span>Updated ${timeAgo(r.updated_at)}</span>
        </div>
      </a>`;
  }

  function render() {
    const list = filtered();
    grid.innerHTML = list.length
      ? list.slice(0, state.shown).map(card).join("")
      : `<p class="repos__empty">No repositories match “${esc(state.q)}”.</p>`;
    moreBtn.parentElement.style.display = list.length > state.shown ? "" : "none";
    if (window.gsap) {
      gsap.fromTo(grid.children, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .6, stagger: .04, ease: "power3.out", overwrite: true, clearProps: "transform" });
    }
    document.dispatchEvent(new CustomEvent("repos:rendered"));
  }

  function buildFilters() {
    const counts = {};
    repos.forEach((r) => { const l = r.language || "Other"; counts[l] = (counts[l] || 0) + 1; });
    const langs = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    filtersEl.querySelector('[data-lang="all"]').innerHTML = `All <small>${repos.length}</small>`;
    langs.forEach(([l, n]) => {
      const b = document.createElement("button");
      b.className = "filter"; b.dataset.lang = l; b.setAttribute("role", "tab"); b.setAttribute("aria-selected", "false");
      b.innerHTML = `${esc(l)} <small>${n}</small>`;
      filtersEl.appendChild(b);
    });
    filtersEl.addEventListener("click", (e) => {
      const b = e.target.closest(".filter"); if (!b) return;
      filtersEl.querySelectorAll(".filter").forEach((x) => { x.classList.toggle("is-active", x === b); x.setAttribute("aria-selected", x === b); });
      state.lang = b.dataset.lang; state.shown = PAGE; render();
    });

    // Language bars: every language used inside the repos (snapshot), primary language as fallback
    if (langsEl) {
      const bars = (rows, total) => {
        const top = rows[0][1];
        langsEl.innerHTML = rows.map(([l, n]) => `
          <li><div class="row"><span>${esc(l)}</span><span>used in ${n} repo${n === 1 ? "" : "s"} · ${Math.round(n / total * 100)}%</span></div>
          <div class="bar"><i style="--w:${(n / top) * 100}%"></i></div></li>`).join("");
      };
      bars(langs.filter(([l]) => l !== "Other"), repos.length);
      fetch("data/languages.json", { cache: "no-cache" }).then((r) => r.json()).then((d) => {
        const rows = (d.languages || []).slice(0, 8).map((x) => [x.lang, x.repos]);
        if (rows.length) { bars(rows, d.repos || repos.length); document.dispatchEvent(new CustomEvent("repos:rendered")); }
      }).catch(() => {});
    }
  }

  /* ---------- Contribution calendar (snapshot from scripts/update_github.py) ---------- */
  (async function contributions() {
    const gridEl = document.querySelector("[data-contrib-grid]");
    if (!gridEl) return doneContrib();
    let c;
    try { c = await (await fetch("data/contributions.json", { cache: "no-cache" })).json(); } catch (_) { return doneContrib(); }
    const days = c.days || [];
    if (!days.length) return doneContrib();
    await prep;
    const fmt = (iso, o) => new Date(iso + "T00:00:00").toLocaleDateString("en-GB", o);
    // pad so the first column starts on Sunday, like GitHub
    const lead = new Date(days[0].d + "T00:00:00").getDay();
    const cells = Array(lead).fill('<i class="is-pad"></i>');
    days.forEach((x, k) => {
      const w = Math.floor((k + lead) / 7);
      const tip = `${x.c || "No"} contribution${x.c === 1 ? "" : "s"} on ${fmt(x.d, { day: "numeric", month: "short", year: "numeric" })}`;
      cells.push(`<i data-l="${x.l}" style="--w:${w}" title="${tip}"></i>`);
    });
    gridEl.innerHTML = cells.join("");
    gridEl.parentElement.style.setProperty("--weeks", Math.ceil(cells.length / 7));
    // month labels at the first week each month starts
    const monthsEl = document.querySelector("[data-contrib-months]");
    let lastM = -1;
    const marks = [];
    days.forEach((x, k) => {
      const m = new Date(x.d + "T00:00:00").getMonth();
      if (m !== lastM && (k + lead) % 7 === 0) { marks.push([Math.floor((k + lead) / 7), fmt(x.d, { month: "short" })]); lastM = m; }
    });
    if (marks.length > 1 && marks[1][0] - marks[0][0] < 3) marks.shift();   // no squeezed first label
    monthsEl.innerHTML = marks.map(([w, t]) => `<span style="--w:${w}">${t}</span>`).join("");
    const set = (k, v) => { const el = document.querySelector(`[data-contrib-stats] [data-k="${k}"]`); if (el) el.textContent = v; };
    set("total", c.total.toLocaleString("en-US"));
    const yl = document.querySelector('[data-contrib-stats] [data-k="total"] + span');
    if (yl && c.year) yl.textContent = `contributions in ${c.year}`;
    set("active_days", c.active_days);
    set("best", c.best_day ? c.best_day.c : 0);
    set("longest_streak", `${c.longest_streak}d`);
    const up = document.querySelector("[data-contrib-updated]");
    if (up) up.textContent = `updated ${fmt(c.updated, { day: "numeric", month: "short", year: "numeric" })}`;
    // cells sweep in once, column by column
    const scroller = gridEl.parentElement;
    scroller.scrollLeft = scroller.scrollWidth;                      // newest weeks visible on small screens
    new IntersectionObserver((es, io) => es.forEach((e) => { if (e.isIntersecting) { gridEl.classList.add("is-in"); io.disconnect(); } }), { threshold: .3 }).observe(gridEl);
    document.dispatchEvent(new CustomEvent("repos:rendered"));
    doneContrib();
  })();

  let t;
  searchEl.addEventListener("input", () => {
    clearTimeout(t);
    t = setTimeout(() => { state.q = searchEl.value.trim(); state.shown = PAGE; render(); }, 180);
  });
  moreBtn.addEventListener("click", () => { state.shown += PAGE; render(); });

  load().then(async (data) => {
    await prep;
    repos = (Array.isArray(data) ? data : []).filter((r) => !r.fork && r.name !== `${USER}.github.io`);
    document.querySelectorAll("[data-repo-count]").forEach((el) => (el.textContent = repos.length));
    // total includes private repos (not visible to the public API): private = total - public
    const totalEl = document.querySelector("[data-repo-total]");
    const total = totalEl ? +totalEl.dataset.repoTotal : 0;
    document.querySelectorAll("[data-repo-private]").forEach((el) => (el.textContent = Math.max(0, total - repos.length)));
    const live = document.querySelector('[data-live="repos"]');
    if (live) live.dataset.counter = repos.length;
    buildFilters();
    render();
    doneRepos();
  }).catch(() => {
    doneRepos();
    grid.innerHTML = `<p class="repos__empty">Couldn't load repositories. <a class="link-arrow" href="https://github.com/${USER}?tab=repositories" target="_blank" rel="noopener">View on GitHub</a></p>`;
  });
})();
