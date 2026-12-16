/* Harshita Sharma — portfolio interactions & motion (v2) */
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const hasGSAP = !!(window.gsap && window.ScrollTrigger);
  const body = document.body;
  const lite = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;
  if (lite) document.documentElement.classList.add("lite");
  const touchFx = !finePointer || window.innerWidth < 961;   // phones & tablets: skip the costly canvas work
  if (touchFx) document.documentElement.classList.add("touch-fx");

  $$("[data-copyright-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  /* ---------- Featured projects (stacking deck) ---------- */
  const deck = $("[data-projects]");
  if (deck && window.FEATURED_PROJECTS) {
    const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    deck.innerHTML = window.FEATURED_PROJECTS.map((p, i) => `
      <article class="project-card" style="--i:${i}" data-cursor="view">
        <div class="project-card__visual">
          ${p.img ? `<img class="project-card__img" src="${esc(p.img)}" alt="${esc(p.title)} preview" loading="eager" decoding="async" onerror="this.remove()">` : ""}
          ${(window.PROJECT_ART || {})[p.art] || ""}
          <span class="project-card__tag">${esc(p.tag)}</span>
          <span class="project-card__num">${String(i + 1).padStart(2, "0")}</span>
        </div>
        <div class="project-card__body">
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.summary)}</p>
          <ul class="points">${p.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
          <ul class="chips chips--sm">${p.stack.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
          <div class="project-card__links">
            ${p.repo ? `<a class="link-arrow" href="${esc(p.repo)}" target="_blank" rel="noopener">View code <i class="arrow"></i></a>` : `<span class="muted mono">// private · in progress</span>`}
          </div>
        </div>
        <div class="project-card__shade"></div>
      </article>`).join("");
  }

  /* ---------- Automations (pipeline cards) ---------- */
  const flowsEl = $("[data-automations]");
  if (flowsEl && window.AUTOMATIONS) {
    const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    flowsEl.innerHTML = window.AUTOMATIONS.map((a) => `
      <article class="flow" ${a.repo ? 'data-cursor="view"' : ""}>
        ${a.img ? `<figure class="flow__media"><img src="${esc(a.img)}" alt="${esc(a.title)} preview" loading="eager" decoding="async" onerror="this.parentNode.remove()"></figure>` : ""}
        <div class="flow__top"><span class="flow__tag">${esc(a.tag)}</span><span class="flow__status"><i></i>running</span></div>
        <h3>${esc(a.title)}</h3>
        <p>${esc(a.summary)}</p>
        <ol class="pipe" aria-label="How it works">${a.flow.map((s) => `<li class="pipe__step"><span>${esc(s)}</span></li>`).join("")}</ol>
        <ul class="points">${a.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        <ul class="chips chips--sm">${a.stack.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        ${a.repo ? `<a class="link-arrow" href="${esc(a.repo)}" target="_blank" rel="noopener">View code <i class="arrow"></i></a>` : ""}
      </article>`).join("");
  }

  /* ---------- Client sites (browser-frame cards) ---------- */
  const sitesEl = $("[data-clients]");
  if (sitesEl && window.CLIENT_SITES) {
    const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const host = (c) => c.domain || (c.url ? c.url.replace(/^https?:\/\/(www\.)?/, "") : "");
    sitesEl.innerHTML = window.CLIENT_SITES.map((c, i) => `
      <article class="site" ${c.url ? 'data-cursor="view"' : ""}>
        <div class="site__frame">
          <div class="site__bar"><i></i><i></i><i></i><span>${esc(host(c))}</span></div>
          <div class="site__shot"><img src="${esc(c.img)}" alt="${esc(c.title)} home page" loading="eager" decoding="async"></div>
        </div>
        <div class="site__body">
          <div class="site__top"><span class="flow__tag">${esc(c.tag)}</span><span class="site__status${c.url ? " is-live" : ""}"><i></i>${esc(c.status)}</span></div>
          <h3><span class="site__idx mono">${String(i + 1).padStart(2, "0")}</span>${esc(c.title)}</h3>
          <p>${esc(c.summary)}</p>
          <ul class="points">${c.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
          <ul class="chips chips--sm">${c.stack.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
          ${c.url ? `<a class="link-arrow" href="${esc(c.url)}" target="_blank" rel="noopener">Visit live site <i class="arrow"></i></a>` : `<span class="muted mono">// client project · code private</span>`}
        </div>
      </article>`).join("");
  }

  /* ---------- Stack layers: wrap body for height animation ---------- */
  $$(".layer__body").forEach((b) => {
    const inner = document.createElement("div");
    inner.className = "layer__inner";
    while (b.firstChild) inner.appendChild(b.firstChild);
    b.appendChild(inner);
  });
  const layers = $$(".layer");
  const setLayer = (l) => {
    const k = layers.indexOf(l);
    layers.forEach((x, i) => { x.classList.toggle("is-active", x === l); x.classList.toggle("is-lit", i <= k); });
  };
  layers.forEach((l) => l.addEventListener("mouseenter", () => setLayer(l)));
  setLayer(layers[0]);

  /* ---------- Resume preview: scale the A4 page to the card width ---------- */
  const resumeFrame = $("[data-resume-frame]");
  if (resumeFrame) {
    const fit = () => resumeFrame.style.setProperty("--s", resumeFrame.clientWidth / 794);
    fit();
    new ResizeObserver(fit).observe(resumeFrame);
  }

  /* ---------- Copy email ---------- */
  $$("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const label = $("[data-copy-label]", btn);
      try { await navigator.clipboard.writeText(btn.dataset.copy); label.textContent = "Copied ✓"; }
      catch (_) { label.textContent = btn.dataset.copy; }
      setTimeout(() => (label.textContent = "Click to copy"), 2000);
    });
  });

  /* ---------- Contact form: sent in the background (FormSubmit), no mail app ---------- */
  const MAIL_TO = "harshita2012sharma@gmail.com";
  const gmailCompose = (subject = "", body = "") =>
    `https://mail.google.com/mail/?view=cm&fs=1&to=${MAIL_TO}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  $$("[data-gmail]").forEach((a) => (a.href = gmailCompose("Hello Harshita")));
  const form = $("[data-contact-form]");
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const note = $("[data-form-note]", form);
      let ok = true;
      $$(".field", form).forEach((f) => {
        const input = $("input, textarea", f);
        const valid = input.value.trim() && (input.type !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value));
        f.classList.toggle("is-error", !valid);
        if (!valid) ok = false;
      });
      if (!ok) { note.textContent = "Please fill in every field with a valid email."; note.classList.add("is-error"); return; }
      note.classList.remove("is-error");
      const d = new FormData(form);
      if (d.get("_honey")) return;                                   // bot filled the hidden field
      const subject = `Portfolio enquiry from ${d.get("name")}`;
      const btn = $("button[type=submit]", form);
      btn.disabled = true;
      note.textContent = "Sending…";
      try {
        const res = await fetch(`https://formsubmit.co/ajax/${MAIL_TO}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name: d.get("name"), email: d.get("email"), message: d.get("message"),
            _subject: subject, _replyto: d.get("email"), _template: "table", _captcha: "false"
          })
        });
        const out = await res.json().catch(() => ({}));
        if (/activat/i.test(out.message || "")) {
          // FormSubmit's one-time setup: the owner must click "Activate Form" in the email it sends
          console.warn("FormSubmit:", out.message);
          throw new Error("activation");
        }
        if (!res.ok || String(out.success) === "false") throw new Error(out.message || res.status);
        note.textContent = "Thanks! Your message is on its way. I'll reply soon.";
        form.reset();
      } catch (err) {
        if (window.console) console.warn("Contact form:", err && err.message);
        // service down: open Gmail in the browser (never the desktop mail app)
        note.innerHTML = `Couldn't send right now. <a class="link-arrow" target="_blank" rel="noopener" href="${gmailCompose(subject, `${d.get("message")}\n\n— ${d.get("name")} (${d.get("email")})`)}">Send via Gmail instead</a>`;
        note.classList.add("is-error");
      } finally {
        btn.disabled = false;
      }
    });
  }

  /* ---------- Mobile menu ---------- */
  const toggle = $(".nav__toggle"), menu = $(".mobile-menu");
  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.classList.toggle("is-open", open);
    menu.setAttribute("aria-hidden", !open);
    document.documentElement.classList.toggle("menu-open", open);
  };
  $$("[data-mm-close]", menu).forEach((el) => el.addEventListener("click", () => setMenu(false)));
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));

  /* ---------- Loader wave: flowing field of particles ---------- */
  function startWave(cv) {
    if (!cv || lite || touchFx) return () => {};
    const ctx = cv.getContext("2d", { alpha: true });
    const SCALE = .42;                                   // draw at half res, CSS stretches it (soft glow for free)
    let w, h, on = true, t = 0, last = performance.now();
    const size = () => { w = cv.clientWidth * SCALE; h = cv.clientHeight * SCALE; cv.width = w; cv.height = h; };
    size(); addEventListener("resize", size);
    const BUCKETS = 5, colors = ["#D1D5DB", "#FFFFFF"];
    let odd = false;
    const frame = (now) => {
      if (!on) return;
      odd = !odd;
      if (odd) { requestAnimationFrame(frame); return; }   // draw every other frame
      t += Math.min(80, now - last) / 1000; last = now;
      ctx.clearRect(0, 0, w, h);
      const paths = Array.from({ length: 2 * BUCKETS }, () => new Path2D());
      const rows = 20, cols = Math.max(40, Math.round(w / 7));
      for (let r = 0; r < rows; r++) {
        const z = r / (rows - 1);
        const base = h * (.3 + z * .62), amp = (18 + z * 58) * SCALE, dot = Math.max(1, (.7 + z * 2) * SCALE * 1.4);
        for (let c = 0; c < cols; c++) {
          const nx = c / (cols - 1);
          const wave = Math.sin(nx * 5.2 + t * 1.1 + z * 2.4) * .6 + Math.sin(nx * 11 - t * .7 + z * 1.3) * .25;
          const crest = (wave + .85) / 1.7;
          const a = Math.min(1, (.18 + z * .8) * (.3 + crest * 1.1));
          const k = (crest > .62 ? BUCKETS : 0) + Math.min(BUCKETS - 1, Math.floor(a * BUCKETS));
          paths[k].rect(nx * w, base - wave * amp, dot, dot);
        }
      }
      for (let k = 0; k < paths.length; k++) {
        ctx.globalAlpha = ((k % BUCKETS) + .6) / BUCKETS;
        ctx.fillStyle = colors[k < BUCKETS ? 0 : 1];
        ctx.fill(paths[k]);
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
    return () => { on = false; removeEventListener("resize", size); };
  }

  /* ---------- Splitting helpers ---------- */
  function splitChars(el) {
    el.innerHTML = [...el.textContent].map((c) => `<span class="char" data-c="${c === " " ? "" : c}">${c === " " ? "&nbsp;" : c}</span>`).join("");
    return $$(".char", el);
  }
  function splitTokens(el) {
    el.innerHTML = el.textContent.trim().split(/\s+/).map((w) => `<span class="tok">${w}</span>`).join(" ") + '<span class="caret"></span>';
    return $$(".tok", el);
  }
  const giantChars = splitChars($(".giant-row")).concat(splitChars($(".ghost-row")));
  const tokens = splitTokens($(".stream"));
  const counters = $$("[data-counter]");
  const showAllStatic = () => {
    tokens.forEach((t) => t.classList.add("on"));
    counters.forEach((n) => (n.textContent = n.dataset.counter + (n.dataset.suffix || "")));
    $$(".lang-bars").forEach((l) => l.classList.add("is-in"));
    $$(".step").forEach((s) => s.classList.add("is-active"));
    $$(".pipe__step").forEach((s) => s.classList.add("is-on"));
  };

  /* ---------- No GSAP (CDN blocked) ---------- */
  if (!hasGSAP) {
    $(".preloader")?.remove();
    body.classList.remove("is-loading");
    $(".stage__about").style.cssText = "visibility:visible;opacity:1";
    showAllStatic();
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  const isDesktop = () => window.matchMedia("(min-width: 961px)").matches;

  ScrollTrigger.config({ ignoreMobileResize: true, autoRefreshEvents: "visibilitychange,resize" });
  // Layout measurements are batched: during the loader they wait for its paused 88% moment,
  // afterwards they run once, when the browser is idle.
  let refreshWanted = false, refreshTimer = 0, loaderBusy = true;
  const idle = window.requestIdleCallback || ((f) => setTimeout(f, 120));
  const queueRefresh = () => {
    refreshWanted = true;
    if (loaderBusy) return;
    clearTimeout(refreshTimer);
    refreshTimer = setTimeout(() => idle(() => { if (refreshWanted) { refreshWanted = false; ScrollTrigger.refresh(); } }, { timeout: 600 }), 150);
  };
  const flushRefresh = () => { refreshWanted = false; ScrollTrigger.refresh(); };

  /* ---------- Smooth scroll (Lenis) ---------- */
  let lenis = null;
  if (!reduced && window.Lenis && !touchFx) {
    lenis = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.95, touchMultiplier: 1.4 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
  }
  const scrollToTarget = (target, id) => {
    if (id === "#about" && isDesktop()) {
      // About lives inside the pinned stage: jump to where it is fully revealed
      const st = ScrollTrigger.getById("stage");
      const y = st ? st.start + (st.end - st.start) * 0.85 : 0;
      return lenis ? lenis.scrollTo(y, { duration: 1.6 }) : window.scrollTo({ top: y, behavior: "smooth" });
    }
    const off = id === "#home" ? 0 : (lenis ? -20 : -84);
    const box = target.parentElement && target.parentElement.classList.contains("pin-spacer") ? target.parentElement : target;
    const y = id === "#home" ? 0 : Math.max(0, box.getBoundingClientRect().top + scrollY + off);
    const now = lenis ? lenis.scroll : scrollY, near = innerHeight * 1.1;
    if (Math.abs(y - now) > near * 2.2) {
      const jump = y + (now > y ? near : -near);
      if (lenis) lenis.scrollTo(jump, { immediate: true, force: true }); else window.scrollTo(0, jump);
    }
    if (lenis) requestAnimationFrame(() => lenis.scrollTo(y, { duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 3), force: true }));
    else requestAnimationFrame(() => window.scrollTo({ top: y, behavior: reduced ? "auto" : "smooth" }));
  };
  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      const target = id.length > 1 ? $(id) : null;
      if (!target) return;
      e.preventDefault();
      scrollToTarget(target, id);
      history.replaceState(null, "", id);
    });
  });

  /* ---------- Intro (after preloader) ---------- */
  const intro = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
  intro
    .from(".giant-row, .ghost-row", { yPercent: 105, duration: 1.4 }, 0)
    .from(".stage__photo img, .stage__placeholder", { y: 120, opacity: 0, scale: 1.06, duration: 1.6 }, .15)
    .from(".stage__halo", { scale: .4, opacity: 0, duration: 1.8 }, .1)
    .from(".nav", { y: -40, opacity: 0, duration: 1, clearProps: "transform" }, .4)
    .from(".stage__intro > *", { y: 40, opacity: 0, stagger: .1, duration: 1 }, .6)
    .from(".stage__stats li", { y: 40, opacity: 0, stagger: .08, duration: 1 }, .7)
    .from(".stage__hint", { opacity: 0, duration: .8 }, 1.1)
    .add(() => counters.filter((c) => c.closest(".stage__stats")).forEach((n, i) => {
      const o = { v: 0 }, end = +n.dataset.counter, suf = n.dataset.suffix || "";
      gsap.to(o, { v: end, duration: 1.8, delay: i * .1, ease: "power2.out", onUpdate: () => (n.textContent = Math.round(o.v) + suf) });
    }), .8);

  const pre = $(".preloader");
  let started = false;
  // GitHub widgets render only now (github.js waits for this), page becomes paintable
  const prepPage = () => {
    if (!window.__loaderPrep) { window.__loaderPrep = true; document.dispatchEvent(new Event("loader:prep")); }
    return Promise.race([window.__ghDone || Promise.resolve(), new Promise((r) => setTimeout(r, 700))]);
  };
  const revealPage = () => document.documentElement.classList.remove("ld-hold");
  const start = () => {
    if (started) return; started = true;
    prepPage(); revealPage();
    // hide now, tear the loader's layers down later when nothing is animating
    if (pre) { pre.style.visibility = "hidden"; pre.style.pointerEvents = "none"; setTimeout(() => idle(() => pre.remove(), { timeout: 3000 }), 1800); }
    body.classList.remove("is-loading");
    lenis && lenis.start();
    if (!pre || !pre.dataset.refreshed) flushRefresh();
    intro.play();
    // late layout changes (GitHub data, images): one idle refresh, never while the intro is moving
    loaderBusy = true;
    const release = () => { loaderBusy = false; if (refreshWanted) queueRefresh(); };
    intro.progress() >= 1 ? release() : intro.eventCallback("onComplete", release);
  };
  if (reduced) {
    prepPage(); revealPage(); pre.remove(); body.classList.remove("is-loading"); intro.progress(1); loaderBusy = false; queueRefresh();
    $(".stage__about").style.cssText = "visibility:visible;opacity:1";
    showAllStatic();
  } else {
    const stopWave = startWave($(".ld-wave"));
    const c = { v: 0 };
    const counterEl = $("[data-count]"), statusEl = $("[data-status]");
    const progs = $$(".ld-prog"), barFill = $(".ld-bar__fill"), nodesEls = $$(".ld-node"), stepEls = $$(".ld-steps [data-step]");
    const labels = ["Loading assets", "Warming up models", "Building interface", "Initializing experience"];
    const heroImg = $(".stage__photo img");
    const imgReady = new Promise((r) => { if (!heroImg || heroImg.complete) return r(); heroImg.addEventListener("load", r, { once: true }); heroImg.addEventListener("error", r, { once: true }); });
    const pageReady = new Promise((r) => (document.readyState === "complete" ? r() : addEventListener("load", r, { once: true })));
    const fontsOk = document.fonts ? document.fonts.ready : Promise.resolve();
    const allReady = Promise.race([Promise.all([imgReady, fontsOk]), new Promise((r) => setTimeout(r, touchFx ? 2500 : 4000))]);
    let stage = -1;
    // entrance of the dial pieces
    // start moving only once the page has finished its heavy setup (scripts, layout, load event)
    const settled = Promise.race([
      new Promise((r) => (document.readyState === "complete" ? r() : addEventListener("load", r, { once: true })))
        .then(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))),
      new Promise((r) => setTimeout(r, 1200)),
    ]);
    // dial entrance runs as CSS animations (compositor thread): smooth even while the page boots

    let drawn = -1;
    const render = () => {
        const v = c.v;
        if (Math.abs(v - drawn) < .35 && v < 100) return;
        drawn = v;
        counterEl.textContent = Math.round(v);
        progs.forEach((p) => (p.style.strokeDasharray = `${v.toFixed(1)} 100`));
        barFill.style.transform = `scaleX(${v / 100})`;
        const s = Math.min(3, Math.floor(v / 25.01));
        if (s !== stage) {
          stage = s;
          statusEl.textContent = labels[s];
          for (let i = 0; i <= s; i++) {
            if (i < s || v >= 99.5) stepEls[i].classList.add("is-done");
            nodesEls[i].classList.add("is-on");
          }
        }
        if (v >= 99.5) stepEls[3].classList.add("is-done");
    };
    // 0 → 88 on a smooth curve, then the last stretch only once the photo and page are really ready
    const loadTl = gsap.timeline({ paused: true, delay: .15 });
    settled.then(() => loadTl.play());
    loadTl.to(c, { v: 88, duration: touchFx ? 1.4 : 2.1, ease: "power2.out", onUpdate: render })
      .add(() => {
        loadTl.pause();
        allReady.then(prepPage).then(() => {
          revealPage();                       // first paint of the page happens here, while the dial is still
          flushRefresh(); if (pre) pre.dataset.refreshed = "1";
          requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(() => loadTl.resume(), 60)));
        });
      })
      .to(c, { v: 100, duration: .6, ease: "power1.inOut", onUpdate: render });
    const fontsReady = Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), new Promise((r) => setTimeout(r, 2500))]);
    let exiting = false, refreshed = false;
    Promise.all([fontsReady, new Promise((r) => loadTl.eventCallback("onComplete", r))]).then(() => {
      if (started) return;
      exiting = true;
      statusEl.textContent = "Ready";
      body.classList.remove("is-loading");
      refreshed = true; if (pre) pre.classList.add("is-exit");
      stepEls.forEach((el) => el.classList.add("is-done"));
      gsap.set(".preloader__panel", { willChange: "transform", force3D: true });
      gsap.timeline({ delay: .05, onComplete: () => { stopWave(); start(); } })
        .to(".ld-svg, .ld-node", { rotate: 25, scale: 1.15, opacity: 0, duration: .8, ease: "power3.in", transformOrigin: "50% 50%" }, .25)
        .to(".ld-mono", { scale: 2.2, opacity: 0, duration: .8, ease: "power3.in" }, .25)
        .to(".ld-name, .ld-role, .ld-status, .ld-steps, .ld-bar", { y: -24, opacity: 0, duration: .5, stagger: .05, ease: "power2.in" }, .2)
        .to(".ld-wave, .ld-glow", { opacity: 0, duration: .7, onComplete: stopWave }, .3)
        .set(".preloader", { background: "transparent" })
        .to(".preloader__panel--a", { yPercent: -100, duration: 1, ease: "expo.inOut" }, "-=.15")
        .to(".preloader__panel--b", { yPercent: 100, duration: 1, ease: "expo.inOut" }, "<")
        .add(() => intro.play(), "-=.6");
    });
    setTimeout(() => { if (!exiting) start(); }, 9000); // safety net (never cuts the exit animation)
    setTimeout(start, 13000);                            // hard fallback
  }

  if (reduced) return;

  /* ---------- Cursor: arrow is instant, ring trails ---------- */
  if (finePointer) {
    document.documentElement.classList.add("has-cursor");
    const cur = $(".cursor"), ring = $(".cursor-ring");
    let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my, rx = mx, ry = my;
    window.addEventListener("pointermove", (e) => { mx = e.clientX; my = e.clientY; }, { passive: true });
    gsap.ticker.add(() => {
      const k = gsap.ticker.deltaRatio(60);           // 1 at 60fps, scales with frame time
      const fa = 1 - Math.pow(1 - 0.55, k);           // arrow: snappy but never jumpy
      const fr = 1 - Math.pow(1 - (curState === "view" ? 0.34 : 0.16), k); // ring: soft trailing, a bit tighter as the View bubble
      cx += (mx - cx) * fa; cy += (my - cy) * fa;
      rx += (mx - rx) * fr; ry += (my - ry) * fr;
      cur.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0)`;
      ring.style.transform = `translate3d(${rx.toFixed(2)}px, ${ry.toFixed(2)}px, 0)`;
    });
    let curState = "", seen = false;
    const setState = (t) => {
      if (!t || !t.closest) t = document.body;
      const text = !!t.closest("input, textarea");
      const view = !text && !!t.closest('[data-cursor="view"]') && !t.closest("a, button");
      const hover = !text && !view && !!t.closest("a, button, label, .layer");
      const next = view ? "view" : text ? "text" : hover ? "hover" : "";
      if (next === curState) return;          // no class churn = no flicker between child elements
      curState = next;
      [cur, ring].forEach((el) => {
        el.classList.toggle("is-view", next === "view");
        el.classList.toggle("is-text", next === "text");
        el.classList.toggle("is-hover", next === "hover");
      });
    };
    document.addEventListener("pointerover", (e) => { seen = true; setState(e.target); });
    // scrolling moves content under a still mouse without any pointer event: re-check once per frame
    let scrollCheck = 0, settle = 0;
    window.addEventListener("scroll", () => {
      if (!seen) return;
      clearTimeout(settle);                      // once more after scrolling stops (cards may still be easing in)
      settle = setTimeout(() => setState(document.elementFromPoint(mx, my)), 180);
      if (scrollCheck) return;
      scrollCheck = requestAnimationFrame(() => { scrollCheck = 0; setState(document.elementFromPoint(mx, my)); });
    }, { passive: true });
    document.addEventListener("click", (e) => {
      const card = e.target.closest('[data-cursor="view"]');
      if (!card || e.target.closest("a, button")) return;
      const link = card.querySelector("a.link-arrow[href]");
      if (link) window.open(link.href, "_blank", "noopener");
    });
    window.addEventListener("pointerdown", () => cur.classList.add("is-down"));
    window.addEventListener("pointerup", () => cur.classList.remove("is-down"));
    document.documentElement.addEventListener("pointerleave", () => gsap.to([cur, ring], { opacity: 0, duration: .2 }));
    document.documentElement.addEventListener("pointerenter", () => gsap.to([cur, ring], { opacity: 1, duration: .2 }));
  }

  /* ---------- Magnetic buttons ---------- */
  if (finePointer) $$(".magnetic").forEach((el) => {
    const xTo = gsap.quickTo(el, "x", { duration: .6, ease: "elastic.out(1, .45)" });
    const yTo = gsap.quickTo(el, "y", { duration: .6, ease: "elastic.out(1, .45)" });
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - r.left - r.width / 2) * .3);
      yTo((e.clientY - r.top - r.height / 2) * .4);
    });
    el.addEventListener("pointerleave", () => { xTo(0); yTo(0); });
  });

  /* ---------- Neural network canvas (hero) ---------- */
  const canvas = $(".neural");
  const stageEl = $(".stage__pin");
  const mouse = { x: -9999, y: -9999 };
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let w, h, dpr, nodes = [], visible = true;
    const build = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = lite || touchFx ? 0 : Math.min(70, Math.round((w * h) / 20000));
      nodes = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25,
        r: Math.random() * 1.6 + .8, p: Math.random() * 6.28
      }));
    };
    build();
    let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(build, 200); });
    new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(canvas);
    stageEl.addEventListener("pointermove", (e) => {
      const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    });
    stageEl.addEventListener("pointerleave", () => { mouse.x = mouse.y = -9999; });
    const LINK = 130, MOUSE = 190;
    gsap.ticker.add(() => {
      if (!visible || document.hidden || body.classList.contains("is-loading") || !nodes.length) return;
      ctx.clearRect(0, 0, w, h);
      for (const a of nodes) {
        a.x += a.vx; a.y += a.vy; a.p += .03;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;
        const dx = a.x - mouse.x, dy = a.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < MOUSE && d > 0) { a.x += (dx / d) * .6; a.y += (dy / d) * .6; }
      }
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j], dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy;
          if (d2 < LINK * LINK) {
            ctx.strokeStyle = `rgba(156, 163, 175, ${(1 - Math.sqrt(d2) / LINK) * .45})`;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (md < MOUSE * 1.3) {
          ctx.strokeStyle = `rgba(255, 138, 43, ${(1 - md / (MOUSE * 1.3)) * .7})`;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
        ctx.fillStyle = md < MOUSE ? "#F5F7FA" : `rgba(209, 213, 219, ${.45 + Math.sin(a.p) * .25})`;
        ctx.beginPath(); ctx.arc(a.x, a.y, md < MOUSE ? a.r + 1.2 : a.r, 0, 6.283); ctx.fill();
      }
    });
  }

  if (stageEl) new IntersectionObserver(([e]) => stageEl.classList.toggle("is-off", !e.isIntersecting)).observe(stageEl);

  /* ---------- Stage mouse parallax (transform-only, cheap) ---------- */
  if (finePointer) {
    const spot = $(".stage__spot");
    const sx = gsap.quickTo(spot, "x", { duration: .9, ease: "power3" });
    const sy = gsap.quickTo(spot, "y", { duration: .9, ease: "power3" });
    const gx = gsap.quickTo([".stage__giant", ".stage__ghost"], "x", { duration: 1.2, ease: "power3" });
    const hx = gsap.quickTo(".stage__halo", "x", { duration: 1.2, ease: "power3" });
    const hy = gsap.quickTo(".stage__halo", "y", { duration: 1.2, ease: "power3" });
    stageEl.addEventListener("pointermove", (e) => {
      const r = stageEl.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
      sx(e.clientX - r.left); sy(e.clientY - r.top);
      gx(px * -40); hx(px * 30); hy(py * 20);
    });
  }

  /* ---------- Hero name: letters lift near the cursor ---------- */
  if (finePointer) {
    const backChars = $$(".giant-row .char"), frontChars = $$(".ghost-row .char");
    const lifts = backChars.map((c, i) => {
      const a = gsap.quickTo([c, frontChars[i]].filter(Boolean), "y", { duration: .7, ease: "power3" });
      const b = gsap.quickTo([c, frontChars[i]].filter(Boolean), "scaleY", { duration: .7, ease: "power3" });
      return { c, a, b };
    });
    let centres = [];
    const measureChars = () => (centres = lifts.map(({ c }) => { const r = c.getBoundingClientRect(); return r.left + r.width / 2; }));
    stageEl.addEventListener("pointerenter", measureChars);
    addEventListener("resize", () => (centres = []));
    stageEl.addEventListener("pointermove", (e) => {
      if (!centres.length) measureChars();
      lifts.forEach(({ a, b }, k) => {
        const d = Math.abs(e.clientX - centres[k]) / (innerWidth * .14);
        const f = Math.max(0, 1 - d);
        a(-f * 26); b(1 + f * .07);
      });
    });
    stageEl.addEventListener("pointerleave", () => lifts.forEach(({ a, b }) => { a(0); b(1); }));
  }

  /* ---------- 3D tilt + glare on project cards and client sites ---------- */
  if (finePointer) $$(".project-card__visual, .site__frame").forEach((el) => {
    el.classList.add("tilt");
    const glare = document.createElement("span"); glare.className = "tilt-glare"; el.appendChild(glare);
    const rxTo = gsap.quickTo(el, "rotationX", { duration: .8, ease: "power3" });
    const ryTo = gsap.quickTo(el, "rotationY", { duration: .8, ease: "power3" });
    gsap.set(el, { transformPerspective: 1200 });
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      rxTo((.5 - py) * 7); ryTo((px - .5) * 9);
      el.style.setProperty("--gx", px * 100 + "%"); el.style.setProperty("--gy", py * 100 + "%");
    });
    el.addEventListener("pointerleave", () => { rxTo(0); ryTo(0); });
  });

  /* ---------- STAGE: photo slides left, name scatters, about streams in ---------- */
  const mm = gsap.matchMedia();
  mm.add("(min-width: 961px)", () => {
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { id: "stage", trigger: ".stage", start: "top top", end: "+=180%", pin: true, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true }
    });
    const photoEl = $(".stage__photo");
    gsap.set(photoEl, { x: 0, xPercent: -50 });
    // keep the About block fully below the nav: centre it in the free space, shrink if it is taller
    const aboutEl = $(".stage__about");
    const fitAbout = () => {
      gsap.set(aboutEl, { top: 0, yPercent: 0, y: 0, scale: 1 });
      const navB = ($(".nav")?.getBoundingClientRect().bottom || 88) + 14;
      const avail = window.innerHeight - navB - 18, h = aboutEl.offsetHeight;
      const s = Math.min(1, avail / h);
      gsap.set(aboutEl, { scale: s, transformOrigin: "100% 0%", y: navB + (avail - h * s) / 2 });
    };
    fitAbout();
    ScrollTrigger.addEventListener("refreshInit", fitAbout);
    gsap.set(".stage__hint", { x: 0, xPercent: -50 });
    // slide so the photo's left edge lands near the left gutter
    const slideX = () => window.innerWidth * 0.03 - (window.innerWidth / 2 - photoEl.offsetWidth / 2); // xPercent keeps the -50% centring
    tl.to(photoEl, { x: slideX, scale: .95, transformOrigin: "left bottom", duration: 1, ease: "power2.inOut" }, 0)
      .to(giantChars, {
        yPercent: (i) => -60 - (i % 3) * 30, rotate: (i) => (i % 2 ? 1 : -1) * (8 + i * 2), opacity: 0,
        duration: .55, stagger: { each: .04, from: "center" }, ease: "power2.in"
      }, 0)
      .to([".stage__intro", ".stage__stats", ".stage__hint"], { y: 70, opacity: 0, duration: .35, ease: "power2.in" }, 0)
      .to(".scan__box", { opacity: 0, duration: .3 }, 0)
      .fromTo(".stage__about", { autoAlpha: 0, x: 140 }, { autoAlpha: 1, x: 0, duration: .55, ease: "power3.out" }, .45)
      .fromTo(".stage__about > *:not(.chat)", { y: 40 }, { y: 0, stagger: .04, duration: .4, ease: "power3.out" }, .5)
      .add(() => {}, .7)
      .to(tokens, { opacity: 1, duration: .02, stagger: .55 / tokens.length }, .75)
      .to({}, { duration: .25 }); // hold at the end
    tokens.forEach((t) => (t.style.opacity = ""));
    return () => { ScrollTrigger.removeEventListener("refreshInit", fitAbout); gsap.set(".stage__about", { clearProps: "all" }); };
  });
  mm.add("(max-width: 960px)", () => {
    gsap.to(tokens, { opacity: 1, stagger: .03, duration: .1, ease: "none", scrollTrigger: { trigger: ".chat", start: "top 85%", end: "bottom 40%", scrub: true } });
  });

  /* ---------- HUD: scroll = training run ---------- */
  const nav = $(".nav"), bar = $(".progress span");
  const epochEl = $("[data-epoch]"), lossEl = $("[data-loss]"), accEl = $("[data-acc]");
  let lastY = 0;
  ScrollTrigger.create({
    start: 0, end: "max",
    onUpdate: (self) => {
      const p = self.progress;
      bar.style.transform = `scaleX(${p})`;
      epochEl.textContent = String(Math.min(8, 1 + Math.floor(p * 8))).padStart(2, "0");
      lossEl.textContent = (2.3026 * Math.exp(-4.2 * p) + .0312).toFixed(4);
      accEl.textContent = (10 + 88.7 * (1 - Math.exp(-4.2 * p))).toFixed(1);
      const y = self.scroll();
      nav.classList.toggle("is-scrolled", y > 40);
      lastY = y;
    }
  });

  /* ---------- Nav active state ---------- */
  const navLinks = $$(".nav__links a");
  const navMap = { repos: "clients", activity: "journey" };
  $$("[data-section]").forEach((sec) => {
    ScrollTrigger.create({
      trigger: sec, start: "top 50%", end: "bottom 50%",
      onToggle: (self) => {
        if (!self.isActive) return;
        const id = "#" + (navMap[sec.id] || sec.id);
        navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === id));
        $$(".mm__links a").forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === id));
        const here = $("[data-nav-here]");
        if (here) here.lastChild.textContent = id.slice(1);
      }
    });
  });

  /* ---------- Section titles: masked line reveal ---------- */
  $$(".head").forEach((head) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: head, start: "top 82%" } });
    tl.from($(".head__kicker", head), { y: 20, opacity: 0, duration: .6, ease: "power3.out" })
      .from($$(".mask > span", head), { yPercent: 110, rotate: 3, duration: 1.1, stagger: .12, ease: "expo.out" }, "<.05");
    const note = $(".head__note", head);
    if (note) tl.from(note, { y: 20, opacity: 0, duration: .7 }, "<.3");
  });

  /* ---------- Marquees: speed follows scroll velocity ---------- */
  let scrollVel = 0, scrollDir = 1;
  ScrollTrigger.create({ onUpdate: (self) => { scrollVel = Math.max(scrollVel, Math.min(Math.abs(self.getVelocity()) / 1600, 1.2)); } });
  function loopMarquee(trackEl, speed, copies, reverse) {
    if (!trackEl) return;
    trackEl.innerHTML = trackEl.innerHTML.repeat(copies * 2);
    const tween = reverse
      ? gsap.fromTo(trackEl, { xPercent: -50 }, { xPercent: 0, duration: speed, ease: "none", repeat: -1 })
      : gsap.to(trackEl, { xPercent: -50, duration: speed, ease: "none", repeat: -1 });
    let ts = 1, hoverSlow = 1, onScreen = true;
    const host = trackEl.closest(".tapes");
    new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; onScreen ? tween.resume() : tween.pause(); }).observe(trackEl.parentElement);
    if (host) { host.addEventListener("pointerenter", () => (hoverSlow = .45)); host.addEventListener("pointerleave", () => (hoverSlow = 1)); }
    gsap.ticker.add(() => {
      if (!onScreen) return;
      const target = (1 + scrollVel) * hoverSlow;
      ts += (target - ts) * 0.04;
      scrollVel *= 0.95;
      tween.timeScale(ts);
    });
  }
  loopMarquee($(".tape--front .tape__track"), 34, 2);
  loopMarquee($(".tape--back .tape__track"), 42, 2, true);
  gsap.from(".tape", { opacity: 0, y: 30, duration: 1.2, stagger: .15, ease: "expo.out", scrollTrigger: { trigger: ".tapes", start: "top 90%" } });
  gsap.fromTo(".tapes__rule", { scaleX: 0 }, { scaleX: 1, duration: 1.6, stagger: .12, ease: "expo.inOut", scrollTrigger: { trigger: ".tapes", start: "top 90%" } });
  loopMarquee($(".footer__track"), 30, 2);

  /* ---------- Stack layers: active by scroll ---------- */
  layers.forEach((l) => {
    ScrollTrigger.create({ trigger: l, start: "top 62%", end: "bottom 62%", onToggle: (self) => self.isActive && setLayer(l) });
    gsap.from(l, { opacity: 0, y: 50, duration: 1, ease: "expo.out", scrollTrigger: { trigger: l, start: "top 92%" } });
  });

  /* ---------- Work deck: previous card shrinks & dims as next arrives ---------- */
  mm.add("(min-width: 961px)", () => {
    const cards = $$(".project-card");
    cards.forEach((card, i) => {
      const next = cards[i + 1];
      if (!next) return;
      gsap.timeline({ scrollTrigger: { trigger: next, start: "top bottom", end: `top ${96 + (i + 1) * 16}px`, scrub: true } })
        .to(card, { scale: .9, ease: "none" }, 0)
        .to($(".project-card__shade", card), { opacity: .55, ease: "none" }, 0);
    });
    cards.forEach((card) => {
      const art = $(".project-card__visual svg", card);
      if (art) gsap.fromTo(art, { yPercent: 8 }, { yPercent: -8, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true } });
    });
  });
  mm.add("(max-width: 960px)", () => {
    $$(".project-card").forEach((c) => gsap.from(c, { y: 60, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: c, start: "top 90%" } }));
  });

  /* ---------- Automations: cards rise, data "flows" through each pipeline ---------- */
  $$(".flow").forEach((card, i) => {
    gsap.from(card, { y: 80, opacity: 0, duration: 1.1, delay: (i % 2) * .12, ease: "expo.out", scrollTrigger: { trigger: card, start: "top 90%" } });
    const stepsEls = $$(".pipe__step", card);
    const loop = gsap.timeline({ paused: true, repeat: -1, repeatDelay: .8 });
    stepsEls.forEach((s, k) => loop.call(() => s.classList.add("is-on"), null, k * .45));
    loop.call(() => stepsEls.forEach((s) => s.classList.remove("is-on")), null, stepsEls.length * .45 + 1.2);
    ScrollTrigger.create({ trigger: card, start: "top 85%", end: "bottom 10%", onToggle: (self) => (self.isActive ? loop.play() : loop.pause()) });
  });

  /* ---------- Client sites: frame rises, page scrolls inside the browser ---------- */
  $$(".site").forEach((card) => {
    gsap.from(card, { y: 90, opacity: 0, duration: 1.1, ease: "expo.out", clearProps: "transform", scrollTrigger: { trigger: card, start: "top 88%" } });
    const shot = $(".site__shot img", card);
    if (shot) gsap.fromTo(shot, { yPercent: 0 }, { yPercent: -10, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true } });
  });

  /* ---------- Repos ---------- */
  gsap.from(".repos__controls", { y: 30, opacity: 0, duration: .8, ease: "power3.out", scrollTrigger: { trigger: ".repos__controls", start: "top 90%" } });
  document.addEventListener("repos:rendered", queueRefresh);

  /* ---------- Journey: giant year swaps as steps pass ---------- */
  const yearEl = $("[data-year-display]"), labelEl = $("[data-label-display]");
  const steps = $$(".step");
  const showStep = (s) => {
    steps.forEach((x) => x.classList.toggle("is-active", x === s));
    if (yearEl.textContent !== s.dataset.year) {
      gsap.timeline()
        .to(yearEl, { yPercent: -40, opacity: 0, duration: .25, ease: "power2.in" })
        .add(() => (yearEl.textContent = s.dataset.year))
        .fromTo(yearEl, { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .5, ease: "expo.out" });
    }
    if (labelEl.textContent !== s.dataset.label) {
      gsap.fromTo(labelEl, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .5, onStart: () => (labelEl.textContent = s.dataset.label) });
    }
  };
  steps.forEach((s) => ScrollTrigger.create({ trigger: s, start: "top 55%", end: "bottom 55%", onToggle: (self) => self.isActive && showStep(s) }));
  showStep(steps[0]);
  gsap.to(".journey__rail i", { scaleX: 1, ease: "none", scrollTrigger: { trigger: ".journey__list", start: "top 55%", end: "bottom 55%", scrub: true } });

  /* ---------- Activity / resume / contact ---------- */
  $$(".activity .panel, .resume__preview, .contact__form").forEach((p) =>
    gsap.from(p, { y: 70, opacity: 0, duration: 1.1, ease: "expo.out", clearProps: "transform", scrollTrigger: { trigger: p, start: "top 90%" } }));
  ScrollTrigger.create({ trigger: ".activity", start: "top 70%", once: true, onEnter: () => $$(".lang-bars").forEach((l) => l.classList.add("is-in")) });
  gsap.from(".resume__lead, .resume__actions > *", { y: 30, opacity: 0, duration: .8, stagger: .08, ease: "power3.out", scrollTrigger: { trigger: ".resume__lead", start: "top 88%" } });
  gsap.from(".contact__lead, .contact__email, .contact__list li", { y: 30, opacity: 0, duration: .8, stagger: .07, ease: "power3.out", scrollTrigger: { trigger: ".contact__info", start: "top 85%" } });

  document.fonts && document.fonts.ready.then(queueRefresh);
  window.addEventListener("load", queueRefresh);
})();
