// mcdowell.dev: choreography layer. Everything here is progressive
// enhancement: the document reads fine without it. Words live in content.js.
import { boot as BOOT, commands as COMMANDS, sessions as SESSIONS } from "/content.js";
import { createConsole } from "/console.js";

const root = document.documentElement;
const q = (sel, el = document) => el.querySelector(sel);
const qa = (sel, el = document) => Array.from(el.querySelectorAll(sel));
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
const coarsePointer = matchMedia("(pointer: coarse)").matches;
const hasGsap = typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined";
if (hasGsap) gsap.registerPlugin(ScrollTrigger, ...(typeof SplitText !== "undefined" ? [SplitText] : []));

// Whether motion is on. boot.js set the initial value before first paint; the
// footer toggle and the command palette flip it live through setMotion().
// Without GSAP (blocked or failed to load) the page stays in its static form.
let motion = hasGsap && !root.classList.contains("reduce");
if (!hasGsap) root.classList.add("no-gsap");

/* ---- Toast ----------------------------------------------------------------- */
const toastEl = q(".toast");
let toastTimer;
function toast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add("on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("on"), 2200);
}

/* ---- Smooth scroll (Lenis) --------------------------------------------------- */
// Lenis is only fetched where it is used: fine pointers, with motion on.
let lenis = null;
let lenisLoading = null;
const lenisTick = (t) => lenis?.raf(t * 1000);
function loadLenis() {
  if (typeof Lenis !== "undefined") return Promise.resolve();
  lenisLoading ??= new Promise((resolve) => {
    const s = document.createElement("script");
    s.src = "/vendor/lenis-1.3.26.min.js";
    s.onload = s.onerror = () => resolve();
    document.head.append(s);
  });
  return lenisLoading;
}
async function startLenis() {
  if (lenis || !(hasGsap && finePointer)) return;
  await loadLenis();
  if (lenis || !motion || typeof Lenis === "undefined") return;
  lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(lenisTick);
  gsap.ticker.lagSmoothing(0);
}
function stopLenis() {
  if (!lenis) return;
  gsap.ticker.remove(lenisTick);
  lenis.destroy();
  lenis = null;
}
function scrollToTarget(target) {
  const el = typeof target === "string" ? q(target) : target;
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: el.id === "top" ? 0 : -24, duration: 1.4 });
  else el.scrollIntoView({ behavior: motion ? "smooth" : "auto", block: "start" });
}
qa('a[href^="#"]').forEach((a) => {
  // The skip link keeps its native behaviour, which also moves keyboard focus.
  if (a.classList.contains("skip")) return;
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    if (!id || id === "#" || !q(id)) return;
    e.preventDefault();
    scrollToTarget(id);
    history.replaceState(null, "", id);
  });
});

/* ---- Connect sequence (boot) ------------------------------------------------- */
function runBoot() {
  return new Promise((resolve) => {
    const boot = q("#boot");
    const list = q("#boot-lines");
    const bar = q(".boot-bar span");
    if (!motion || !boot || !list || !root.classList.contains("is-booting")) { root.classList.remove("is-booting"); return resolve(false); }

    const colo = q('[data-edge="colo"]')?.textContent?.trim() || "the edge";
    list.replaceChildren();
    const items = BOOT.map(({ id, colour, text }) => {
      const li = document.createElement("li");
      li.className = `is-${colour}`;
      const chip = document.createElement("span");
      chip.className = "boot-id";
      chip.textContent = id;
      const msg = document.createElement("span");
      msg.className = "msg";
      msg.textContent = text.replace("{colo}", colo);
      const tick = document.createElement("span");
      tick.className = "tick";
      tick.textContent = "✓";
      li.append(chip, msg, tick);
      list.append(li);
      return li;
    });

    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      try { localStorage.setItem("booted", "1"); } catch {}
      window.removeEventListener("keydown", finish);
      boot.removeEventListener("click", finish);
      // The hero is already painted under the overlay, so its own intro is skipped.
      const out = () => { root.classList.add("intro-done"); root.classList.remove("is-booting"); resolve(true); };
      if (hasGsap) gsap.to(boot, { yPercent: -100, duration: 0.55, ease: "power4.inOut", onComplete: () => { out(); gsap.set(boot, { clearProps: "all" }); } });
      else out();
    };
    window.addEventListener("keydown", finish);
    boot.addEventListener("click", finish);

    // About 1.2 seconds in all: quick enough to read as a handshake, not a wait.
    const step = 0.12;
    items.forEach((li, i) => setTimeout(() => li.classList.add("on"), 60 + i * step * 1000));
    if (hasGsap) gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: items.length * step + 0.2, ease: "power2.inOut" });
    setTimeout(finish, items.length * step * 1000 + 450);
  });
}

/* ---- Console ------------------------------------------------------------------- */
let consoleCtl = null;
{
  const el = q("[data-console]");
  if (el) {
    // In motion mode the console waits for the connect sequence and hero intro.
    const pauseBtn = q("[data-console-pause]", el);
    let state = "playing";
    const onState = (next) => {
      state = next;
      if (pauseBtn) pauseBtn.textContent = { playing: "Pause", paused: "Play", idle: "Replay" }[next];
    };
    try { consoleCtl = createConsole(el, SESSIONS, { motion, autostart: !motion, onState }); } catch (err) { console.warn("Console disabled:", err); }
    pauseBtn?.addEventListener("click", () => {
      if (state === "idle") consoleCtl?.select(SESSIONS[0].id);
      else consoleCtl?.setPaused(state === "playing");
    });
  }
}

/* ---- Scroll choreography -------------------------------------------------------- */
// Top bar backing: on whenever the page is scrolled, from a plain scroll listener.
// (A ScrollTrigger with an end point switches off again on reaching the very bottom
// of the page, which left the bar transparent over the last section.)
const topBar = q(".top");
const syncTopBar = () => topBar?.classList.toggle("is-scrolled", scrollY > 40);
addEventListener("scroll", syncTopBar, { passive: true });
addEventListener("resize", syncTopBar, { passive: true });
syncTopBar();

// Everything scroll-driven is built inside one gsap.context(), so turning motion
// off reverts it in a single call and turning it back on rebuilds it.
let scrollCtx = null;

function buildScroll() {
  if (!hasGsap || scrollCtx) return;
  scrollCtx = gsap.context(() => {
    // Progress rail and active nav: state, not decoration, so always on.
    if (q(".progress span")) gsap.to(".progress span", { scaleX: 1, ease: "none", scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: motion ? 0.4 : true } });
    // Active nav: the last section whose top has crossed mid-viewport. Measured live
    // (through the pin spacer where a section is pinned), so pinning can't skew it.
    const navItems = qa("[data-nav]").map((link) => ({ link, section: q(link.getAttribute("href")) })).filter((n) => n.section);
    const updateNav = () => {
      const mid = innerHeight / 2;
      let current = null;
      for (const n of navItems) {
        const box = n.section.parentElement?.classList.contains("pin-spacer") ? n.section.parentElement : n.section;
        if (box.getBoundingClientRect().top <= mid) current = n;
      }
      for (const n of navItems) {
        const on = n === current;
        n.link.classList.toggle("is-active", on);
        if (on) n.link.setAttribute("aria-current", "true"); else n.link.removeAttribute("aria-current");
      }
    };
    if (navItems.length) ScrollTrigger.create({ start: 0, end: "max", onUpdate: updateNav, onRefresh: updateNav });

    if (!motion) return;

    // Hero: the console recedes as you scroll away.
    const hero = q(".hero");
    if (hero) gsap.timeline({ scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } })
      .fromTo(".console", { y: 0, scale: 1, opacity: 1 }, { y: 60, scale: 0.97, opacity: 0.25, ease: "none", immediateRender: false }, 0)
      .fromTo(".hero-head", { opacity: 1, y: 0 }, { opacity: 0, y: -30, ease: "none", immediateRender: false }, 0);
    // The tagline sits below the console, so on tall (mobile) heroes it would still be
    // visible when it reaches the header. Fade it on its own, before it gets there.
    if (q(".hero-tag")) gsap.fromTo(".hero-tag", { opacity: 1 }, { opacity: 0, ease: "none", immediateRender: false, scrollTrigger: { trigger: ".hero-tag", start: "top 75%", end: "top 40%", scrub: true } });

    // Statement: pinned while its words light up as you scroll; <em> words go coral.
    const statement = q("[data-words]");
    let restoreStatement = null;
    if (statement) {
      const original = Array.from(statement.childNodes).map((n) => n.cloneNode(true));
      restoreStatement = () => statement.replaceChildren(...original);
      const frag = document.createDocumentFragment();
      const spans = [];
      const addWords = (text, hot) => {
        text.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(" "); return; }
          const s = document.createElement("span");
          s.className = "w";
          s.textContent = part;
          if (hot) s.dataset.hot = "";
          frag.append(s);
          spans.push(s);
        });
      };
      statement.childNodes.forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) addWords(node.textContent, false);
        else addWords(node.textContent, node.tagName === "EM");
      });
      statement.replaceChildren(frag);
      const ink = getComputedStyle(root).getPropertyValue("--text").trim();
      const accent = getComputedStyle(root).getPropertyValue("--accent").trim();
      // The scroll distance of the pin is reserved in CSS (.statement's bottom margin),
      // so the layout is the same before and after this runs: no shift on deep links.
      const tl = gsap.timeline({ scrollTrigger: { trigger: ".statement", start: "top top", end: "+=120%", pin: true, pinSpacing: false, scrub: 0.5, anticipatePin: 1 } });
      tl.fromTo(".statement .section-label", { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0);
      spans.forEach((s, i) => tl.to(s, { color: "hot" in s.dataset ? accent : ink, duration: 0.6 }, 0.3 + i * 0.22));
      tl.fromTo(".statement-foot", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1.2 }, ">-0.4");
      tl.to({}, { duration: 1 });
    }

    // Reveals play once on entry (the default toggleActions). They are not marked
    // `once`, because a trigger that removes itself while others are still being
    // created breaks a rebuild from a scrolled position (the motion toggle).
    // Line reveals for titles.
    if (typeof SplitText !== "undefined") {
      qa("[data-lines]").forEach((el) => {
        SplitText.create(el, {
          type: "lines", mask: "lines", linesClass: "sl", autoSplit: true,
          onSplit: (self) => gsap.from(self.lines, { yPercent: 110, duration: 1.1, ease: "power4.out", stagger: 0.09, scrollTrigger: { trigger: el, start: "top 88%" } }),
        });
      });
    }

    // Generic reveals.
    qa("[data-reveal]").forEach((el) => {
      gsap.from(el, { opacity: 0, y: 40, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } });
    });
    qa(".section-intro, .contact-text, .contact-links").forEach((el) => {
      gsap.from(el, { opacity: 0, y: 28, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 92%" } });
    });

    // Stack: each row's discipline rule draws down, then its content settles in.
    qa("[data-block]").forEach((block, i) => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: block, start: "top 90%" } });
      tl.from(block, { opacity: 0, y: 20, duration: 0.9, ease: "power3.out", delay: i * 0.04 })
        .from(qa(".block-rule", block), { scaleY: 0, duration: 0.7, ease: "power3.out" }, "<0.1")
        .from(qa(".block-index, .block-main > *, .block-figure, .block-lead", block), { opacity: 0, y: 10, duration: 0.6, stagger: 0.06, ease: "power3.out" }, "<0.1")
        .from(qa(".block-tools li", block), { opacity: 0, y: 6, duration: 0.5, stagger: 0.03, ease: "power3.out" }, "<0.15");
    });

    // Career rail draws as you pass.
    const rail = q("[data-rail-line]");
    if (rail) gsap.to(rail, { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".rail-wrap", start: "top 72%", end: "bottom 60%", scrub: true } });

    // Contact title settles in as the section arrives; the plum field slides in behind it.
    if (q(".contact-title")) gsap.from(".contact-title", { scale: 0.94, opacity: 0.2, transformOrigin: "left bottom", ease: "none", scrollTrigger: { trigger: ".contact", start: "top 90%", end: "top 30%", scrub: true } });
    if (q(".contact-wedge")) gsap.from(".contact-wedge", { xPercent: 18, opacity: 0, ease: "none", scrollTrigger: { trigger: ".contact", start: "top 85%", end: "top 25%", scrub: true } });

    return () => restoreStatement?.();
  });
}

function teardownScroll() {
  scrollCtx?.revert();
  scrollCtx = null;
  qa("[data-nav]").forEach((link) => { link.classList.remove("is-active"); link.removeAttribute("aria-current"); });
}

/* ---- Motion preference ---------------------------------------------------------- */
function reflectMotion() {
  root.classList.toggle("reduce", !motion);
  root.classList.toggle("motion-on", motion);
  root.classList.toggle("motion-off", !motion);
  qa("[data-motion-state]").forEach((el) => (el.textContent = motion ? "on" : "off"));
  qa("[data-motion-toggle]").forEach((el) => el.setAttribute("aria-pressed", motion ? "true" : "false"));
}
function setMotion(on) {
  if (on === motion) return;
  motion = on;
  try { localStorage.setItem("motion", on ? "on" : "off"); } catch {}
  root.classList.add("intro-done");
  if (hasGsap) gsap.set("[data-magnetic]", { clearProps: "transform" });
  teardownScroll();
  reflectMotion();
  if (on) startLenis(); else stopLenis();
  buildScroll();
  if (hasGsap) ScrollTrigger.refresh();
  consoleCtl?.setMotion(on);
  toast(on ? "Motion on" : "Motion off");
}
reflectMotion();
qa("[data-motion-toggle]").forEach((b) => b.addEventListener("click", () => setMotion(!motion)));

/* ---- Cursor & magnetic buttons -------------------------------------------------------- */
// Listeners stay attached; they do nothing while motion is off (and the CSS hides the cursor).
function setupPointer() {
  if (!(hasGsap && finePointer)) return;
  const cursor = q(".cursor");
  if (cursor) {
    const dot = q(".cursor-dot", cursor);
    const ring = q(".cursor-ring", cursor);
    const dx = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power3" });
    const dy = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power3" });
    const rx = gsap.quickTo(ring, "x", { duration: 0.32, ease: "power3" });
    const ry = gsap.quickTo(ring, "y", { duration: 0.32, ease: "power3" });
    let shown = false;
    window.addEventListener("pointermove", (e) => {
      if (!motion) return;
      if (!shown) { shown = true; root.classList.add("has-cursor"); gsap.set([dot, ring], { x: e.clientX, y: e.clientY }); }
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
    }, { passive: true });
    document.addEventListener("pointerover", (e) => {
      cursor.classList.toggle("is-hover", !!e.target.closest?.("a, button, [role=option], [role=tab], input"));
    });
    window.addEventListener("pointerdown", () => cursor.classList.add("is-down"));
    window.addEventListener("pointerup", () => cursor.classList.remove("is-down"));
    document.addEventListener("mouseleave", () => gsap.to(cursor, { opacity: 0, duration: 0.2 }));
    document.addEventListener("mouseenter", () => gsap.to(cursor, { opacity: 1, duration: 0.2 }));
  }

  qa("[data-magnetic]").forEach((el) => {
    const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
    el.addEventListener("pointermove", (e) => {
      if (!motion) return;
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * 0.24);
      yTo((e.clientY - (r.top + r.height / 2)) * 0.24);
    });
    el.addEventListener("pointerleave", () => { if (motion) gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.4)" }); });
  });
}

/* ---- Command palette -------------------------------------------------------------------- */
function setupPalette() {
  const dialog = q("#palette");
  if (!dialog || typeof dialog.showModal !== "function") return;
  const input = q("[data-palette-input]", dialog);
  const list = q("[data-palette-list]", dialog);
  const box = q(".palette-box", dialog);
  const empty = q(".palette-empty", dialog);
  const sessionColour = Object.fromEntries(SESSIONS.map((s) => [s.id, s.colour]));

  // Show the shortcut the visitor's keyboard actually has.
  const apple = /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent);
  qa("[data-shortcut]").forEach((k) => (k.textContent = apple ? "⌘K" : "Ctrl K"));
  // On touch screens the palette is a menu first: don't raise the keyboard until asked.
  if (coarsePointer && box) { box.tabIndex = -1; box.setAttribute("autofocus", ""); }

  const items = COMMANDS.map((c, i) => {
    const li = document.createElement("li");
    li.id = `palette-option-${i}`;
    li.setAttribute("role", "option");
    li.setAttribute("aria-selected", "false");
    li.dataset.cmd = c.cmd;
    if (c.arg) li.dataset.arg = c.arg;
    li.dataset.keys = c.keys || "";
    if (c.cmd === "session") {
      li.classList.add(`is-${sessionColour[c.arg] || "accent"}`);
      const mark = document.createElement("span");
      mark.className = "pal-mark";
      mark.setAttribute("aria-hidden", "true");
      const id = document.createElement("span");
      id.className = "pal-id";
      id.setAttribute("aria-hidden", "true");
      id.textContent = c.arg;
      li.append(mark, id);
    }
    const label = document.createElement("span");
    label.textContent = c.label;
    li.append(label);
    if (c.kbd) { const k = document.createElement("kbd"); k.setAttribute("aria-hidden", "true"); k.textContent = c.kbd; li.append(k); }
    list.append(li);
    return li;
  });
  let active = 0;

  const visibleItems = () => items.filter((li) => !li.hidden);
  const setActive = (i) => {
    const vis = visibleItems();
    items.forEach((li) => { li.classList.remove("is-active"); li.setAttribute("aria-selected", "false"); });
    if (!vis.length) { input.removeAttribute("aria-activedescendant"); return; }
    active = (i + vis.length) % vis.length;
    vis[active].classList.add("is-active");
    vis[active].setAttribute("aria-selected", "true");
    input.setAttribute("aria-activedescendant", vis[active].id);
    vis[active].scrollIntoView({ block: "nearest" });
  };
  const filter = () => {
    const needle = input.value.trim().toLowerCase();
    items.forEach((li) => {
      const hay = `${li.textContent} ${li.dataset.keys || ""}`.toLowerCase();
      li.hidden = needle !== "" && !needle.split(/\s+/).every((part) => hay.includes(part));
    });
    if (empty) empty.hidden = visibleItems().length > 0;
    setActive(0);
  };
  let opener = null;
  const open = () => {
    if (dialog.open) return;
    opener = document.activeElement;
    lenis?.stop();
    input.value = "";
    filter();
    dialog.showModal();
    if (!coarsePointer) input.focus();
  };
  const close = () => { if (dialog.open) dialog.close(); };
  dialog.addEventListener("close", () => { lenis?.start(); opener?.focus?.({ preventScroll: true }); opener = null; });

  const run = (li) => {
    const { cmd, arg } = li.dataset;
    close();
    switch (cmd) {
      case "goto": scrollToTarget(arg); history.replaceState(null, "", arg); break;
      case "session": consoleCtl?.select(arg); scrollToTarget("#top"); q(`#tab-${arg}`)?.focus({ preventScroll: true }); break;
      case "open": window.open(arg, "_blank", "noopener"); break;
      case "download": { const a = document.createElement("a"); a.href = arg; a.download = ""; document.body.append(a); a.click(); a.remove(); break; }
      case "copy": navigator.clipboard?.writeText(arg).then(() => toast("Link copied"), () => toast("Couldn't copy")); break;
      case "motion": setMotion(!motion); break;
      case "replay": try { localStorage.removeItem("booted"); } catch {} location.reload(); break;
    }
  };

  qa("[data-palette-open]").forEach((b) => b.addEventListener("click", open));
  window.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); dialog.open ? close() : open(); }
    else if (e.key === "/" && !dialog.open && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || "") && !document.activeElement?.isContentEditable) { e.preventDefault(); open(); }
  });
  input.addEventListener("input", filter);
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setActive(active + 1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive(active - 1); }
    else if (e.key === "Home") { e.preventDefault(); setActive(0); }
    else if (e.key === "End") { e.preventDefault(); setActive(visibleItems().length - 1); }
    else if (e.key === "Enter") { e.preventDefault(); const li = visibleItems()[active]; if (li) run(li); }
  });
  items.forEach((li) => {
    li.addEventListener("click", () => run(li));
    li.addEventListener("pointermove", () => { const vis = visibleItems(); const i = vis.indexOf(li); if (i >= 0 && i !== active) setActive(i); });
  });
  dialog.addEventListener("click", (e) => { if (e.target === dialog) close(); });
}

/* ---- Go ------------------------------------------------------------------------------------ */
// Keyboard focus should arrive instantly, not at the end of a smooth scroll.
document.addEventListener("focusin", (e) => {
  if (!lenis || !e.target.matches?.(":focus-visible")) return;
  const r = e.target.getBoundingClientRect();
  if (r.top < 72 || r.bottom > innerHeight - 8) lenis.scrollTo(e.target, { immediate: true, offset: -innerHeight / 3 });
});

(async () => {
  setupPalette();
  setupPointer();
  if (motion) startLenis();
  await document.fonts?.ready;
  buildScroll();
  const booted = await runBoot();
  if (hasGsap) ScrollTrigger.refresh();
  if (booted) {
    // The overlay held the page at the top; honour a deep link now that it has gone.
    let target = null;
    try { target = location.hash.length > 1 ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null; } catch {}
    if (target) {
      if (lenis) lenis.scrollTo(target, { immediate: true });
      else target.scrollIntoView({ behavior: "instant" });
    }
  }
  // The hero's intro is a CSS animation (see styles.css), so first paint never waits on this file.
  setTimeout(() => root.classList.add("intro-done"), 1600);
  setTimeout(() => consoleCtl?.start(), motion ? 350 : 0);
})();
