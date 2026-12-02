/* Live GitHub data: repo grid, filters, search, language bars.
   Falls back to data/github-cache.json if the API is rate-limited or offline. */
(function () {
  const USER = "harshita2012sharma-max";
  const API = `https://api.github.com/users/${USER}/repos?per_page=100&sort=updated`;
  const CACHE_KEY = "gh-repos-v1";
  const CACHE_TTL = 1000 * 60 * 60; // 1 hour in localStorage
  const PAGE = 9;

  const LANG_COLORS = {
    "Python": "#EC6B0F",
    "Jupyter Notebook": "#FF9F5A",
    "HTML": "#AA3604",
    "C": "#A87C64",
    "JavaScript": "#E2D1C7",
    "Other": "#5B4A41"
  };

  const grid = document.querySelector("[data-repos]");
  const filtersEl = document.querySelector("[data-filters]");
  const searchEl = document.querySelector("[data-repo-search]");
  const moreBtn = document.querySelector("[data-repos-more]");
  const langsEl = document.querySelector("[data-langs]");
  if (!grid) return;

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

    // Language bars
    if (langsEl) {
      langsEl.innerHTML = langs.map(([l, n]) => `
        <li><div class="row"><span>${esc(l)}</span><span>${n} repos · ${Math.round(n / repos.length * 100)}%</span></div>
        <div class="bar"><i style="--w:${(n / langs[0][1]) * 100}%"></i></div></li>`).join("");
    }
  }

  let t;
  searchEl.addEventListener("input", () => {
    clearTimeout(t);
    t = setTimeout(() => { state.q = searchEl.value.trim(); state.shown = PAGE; render(); }, 180);
  });
  moreBtn.addEventListener("click", () => { state.shown += PAGE; render(); });

  load().then((data) => {
    repos = (Array.isArray(data) ? data : []).filter((r) => !r.fork && r.name !== `${USER}.github.io`);
    document.querySelectorAll("[data-repo-count]").forEach((el) => (el.textContent = repos.length));
    const live = document.querySelector('[data-live="repos"]');
    if (live) live.dataset.counter = repos.length;
    buildFilters();
    render();
  }).catch(() => {
    grid.innerHTML = `<p class="repos__empty">Couldn't load repositories. <a class="link-arrow" href="https://github.com/${USER}?tab=repositories" target="_blank" rel="noopener">View on GitHub</a></p>`;
  });
})();
