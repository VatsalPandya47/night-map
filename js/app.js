const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

const cityNames = { mumbai: "Mumbai", lincoln: "Lincoln", sf: "San Francisco" };
const cityStops = { mumbai: "mumbai", lincoln: "2022", sf: "2026" };
const aliases = { home: "road", about: "road", start: "road", journey: "road", building: "work", desk: "work", years: "road", map: "road" };

/* Toast */
function toast(html) {
  const el = $("#toast");
  if (!el) return;
  el.innerHTML = html;
  el.classList.add("on");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove("on"), 3400);
}

/* Time */
const zones = [
  ["America/Los_Angeles", "PT", "San Francisco"],
  ["Asia/Kolkata", "IST", "Mumbai"],
  ["America/Chicago", "CT", "Lincoln"]
];
let zoneIndex = 0;

function agoLabel(iso) {
  const mins = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
  if (mins < 60) return mins <= 1 ? "just now" : mins + " min ago";
  const hours = Math.round(mins / 60);
  if (hours < 24) return hours === 1 ? "1 hour ago" : hours + " hours ago";
  const days = Math.round(hours / 24);
  if (days < 30) return days === 1 ? "1 day ago" : days + " days ago";
  const months = Math.round(days / 30);
  return months === 1 ? "1 mo ago" : months + " mos ago";
}

function renderClock() {
  const [zone, abbr, city] = zones[zoneIndex];
  const time = new Intl.DateTimeFormat("en-US", { timeZone: zone, hour: "numeric", minute: "2-digit", hour12: true }).format(new Date());
  $$("[data-clock]").forEach((el) => { el.textContent = time + " " + abbr; });
  $$("[data-clock-city]").forEach((el) => { el.textContent = city; });
  const btn = $("#clock");
  if (btn) btn.setAttribute("aria-label", time + " in " + city + ". Show another city.");
}

/* Finds */
const icons = {
  baxate: '<svg viewBox="0 0 36 36"><path d="M5 31V15L6 4l8 6a14 14 0 0 1 8 0l8-6 1 11v16c-4 3-22 3-26 0z" fill="#1d1b1a"/><path d="M18 16c2 4 7 7 7 11s-3 5-7 5-7-1-7-5 5-7 7-11z" fill="#fff"/><circle cx="12.5" cy="19" r="2.6" fill="#e9c46a"/><circle cx="23.5" cy="19" r="2.6" fill="#e9c46a"/><path d="M16.4 24h3.2L18 26z" fill="#e58b8b"/></svg>',
  paneer: '<svg viewBox="0 0 36 36"><path d="M18 4l13 7-13 7-13-7z" fill="#fff6e2" stroke="#b97a2e" stroke-width="1.6" stroke-linejoin="round"/><path d="M5 11v14l13 7V18z" fill="#f3d7a4" stroke="#b97a2e" stroke-width="1.6" stroke-linejoin="round"/><path d="M31 11v14l-13 7V18z" fill="#e2a85a" stroke="#b97a2e" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  cs: '<svg viewBox="0 0 36 36" fill="none" stroke="#3f8f4a" stroke-width="3" stroke-linecap="round"><circle cx="18" cy="18" r="10"/><path d="M18 3v8M18 25v8M3 18h8M25 18h8"/></svg>',
  messi: '<svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="14" fill="#fff" stroke="#2a211c" stroke-width="2"/><path d="M18 12l6 4.4-2.3 7h-7.4l-2.3-7z" fill="#2a211c"/><path d="M18 12V4.5M24 16.4l7-2.4M21.7 23.4l4.3 6M14.3 23.4L10 29.4M12 16.4L5 14" stroke="#2a211c" stroke-width="1.8"/></svg>',
  drive: '<svg viewBox="0 0 36 36"><path d="M10 7h7l-7 22H3z" fill="#6cc4ee"/><path d="M18 7h7l-7 22h-7z" fill="#2b3f9e"/><path d="M26 7h7l-7 22h-7z" fill="#e2231a"/></svg>'
};
const paw = '<svg viewBox="0 0 24 24" fill="#2a211c"><ellipse cx="12" cy="16" rx="6" ry="5"/><circle cx="5" cy="10" r="2.5"/><circle cx="9.5" cy="6" r="2.5"/><circle cx="14.5" cy="6" r="2.5"/><circle cx="19" cy="10" r="2.5"/></svg>';

const finds = {
  baxate: "Baxate, the unofficial coworker, is riding along.",
  paneer: "Vegetarian, and a big paneer fan.",
  cs: "5 LAN CS:GO tournaments in Mumbai.",
  messi: "Messi and Argentina. They still matter more than they should.",
  drive: "A BMW M3 or M4 Competition. Someday."
};
const found = new Set();
try { JSON.parse(sessionStorage.getItem("vp-found") || "[]").forEach((k) => finds[k] && found.add(k)); } catch (e) {}

function renderFinds() {
  $$("[data-keep]").forEach((b) => b.classList.toggle("found", found.has(b.dataset.keep)));
  const count = $("#finds-count");
  if (count) count.textContent = found.size === 5 ? "All 5 found" : found.size + " of 5 found";
  $$(".tally-dots i").forEach((d, i) => d.classList.toggle("on", i < found.size));
  const tally = $("#tally");
  if (tally) { $("[data-tally]", tally).textContent = found.size + "/5 found"; tally.setAttribute("aria-label", found.size + " of 5 small things found"); }
  document.body.classList.toggle("has-cat", found.has("baxate"));
  document.body.classList.toggle("has-stripes", found.has("drive"));
}

function burst(kind) {
  const fx = $("#fx");
  if (!fx || calm.matches) return;
  let out = "";
  if (kind === "paneer") {
    for (let i = 0; i < 22; i++) out += `<i class="fx-cube" style="left:${Math.random() * 98}%;animation-delay:${Math.random() * 0.6}s;scale:${0.7 + Math.random() * 0.7}"></i>`;
  } else if (kind === "messi") {
    out = `<i class="fx-stripes"></i><i class="fx-ball">${icons.messi}</i>`;
  } else if (kind === "drive") {
    out = '<i class="fx-m"></i>';
  } else if (kind === "baxate") {
    out = '<div class="fx-paws">';
    for (let i = 0; i < 8; i++) out += `<i style="left:calc(50% + ${(i - 4) * 38}px);margin-bottom:${i % 2 ? 18 : 0}px;rotate:90deg;animation-delay:${i * 0.12}s">${paw}</i>`;
    out += "</div>";
  }
  fx.innerHTML = out;
  clearTimeout(burst.timer);
  burst.timer = setTimeout(() => { fx.innerHTML = ""; }, 3400);
}

function discover(kind) {
  const fresh = !found.has(kind);
  found.add(kind);
  try { sessionStorage.setItem("vp-found", JSON.stringify([...found])); } catch (e) {}
  renderFinds();
  burst(kind);
  if (kind === "drive") {
    const car = $("#car");
    if (car) { car.classList.remove("rev", "nudge"); void car.offsetWidth; car.classList.add("rev"); }
  }
  let lead = `<i class="ico">${icons[kind]}</i>`;
  if (kind === "cs") lead = '<span class="pips">' + [0, 1, 2, 3, 4].map((i) => `<b style="animation-delay:${0.15 + i * 0.15}s">${icons.cs}</b>`).join("") + "</span>";
  const tail = fresh && found.size === 5 ? " That is all five." : "";
  toast(lead + "<span>" + finds[kind] + tail + "</span>");
}

function initFinds() {
  $$(".ico").forEach((el) => {
    const k = [...el.classList].find((c) => c.startsWith("ico-"));
    if (k) el.innerHTML = icons[k.slice(4)];
  });
  renderFinds();
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-egg]");
    if (t) discover(t.dataset.egg);
  });
  const words = { baxate: "baxate", paneer: "paneer", csgo: "cs", messi: "messi", bmw: "drive" };
  const plain = { mumbai: "Mumbai is still home.", lincoln: "Lincoln is where college happened.", vatsal: "You found the name." };
  let typed = "";
  document.addEventListener("keydown", (e) => {
    if (e.key.length !== 1 || e.metaKey || e.ctrlKey || e.altKey) return;
    typed = (typed + e.key.toLowerCase()).slice(-12);
    Object.keys(words).forEach((w) => { if (typed.endsWith(w)) { typed = ""; discover(words[w]); } });
    Object.keys(plain).forEach((w) => { if (typed.endsWith(w)) toast(plain[w]); });
  });
  const fine = $("#fine-print");
  if (fine) fine.addEventListener("click", () => toast("A few things on this page are meant to be found. Try typing the cat's name."));
}

/* Photos */
let swiped = false;
function initPhotos() {
  const box = $("#lightbox");
  if (!box) return;
  const img = $("#lightbox-img");
  $$(".photo-open").forEach((btn) => btn.addEventListener("click", () => {
    if (swiped) return;
    img.src = btn.dataset.full;
    img.alt = $("img", btn).alt;
    $("#lightbox-cap").textContent = btn.dataset.cap;
    box.showModal();
  }));
  $("#lightbox-close").addEventListener("click", () => box.close());
  box.addEventListener("click", (e) => { if (e.target === box) box.close(); });
}

/* Road */
function initRoad() {
  const route = $("#route");
  if (!route) return;
  const chapters = $$(".chapter");
  const track = $("#route-track");
  const car = $("#car");
  const ids = chapters.map((c) => c.dataset.stop);
  const narrow = window.matchMedia("(max-width: 820px)");
  let at = [];
  let index = -1;

  const stopsEl = $("#route-stops");
  const legsEl = $("#route-legs");
  stopsEl.innerHTML = chapters.map((c, i) =>
    `<button class="stop" type="button" tabindex="-1" data-i="${i}" aria-label="${cityNames[c.dataset.city]}, ${c.dataset.label}"><span>${c.dataset.label}</span></button>`).join("");
  const glyphs = {
    mumbai: '<path d="M5 20V8h20v12M12 20v-6a3 3 0 0 1 6 0v6M8 8V4h3v4M19 8V4h3v4M13 8V5h4v3M2 20h26"/>',
    lincoln: '<path d="M3 20h24M6 20v-5h18v5M12.5 15V6h5v9M13.5 6a1.5 2 0 0 1 3 0M15 4V2"/>',
    sf: '<path d="M2 15h26M9 20V3M21 20V3M9 7h0M2 13c4-1 6-5 7-9 2 8 10 8 12 0 1 4 3 8 7 9"/>'
  };
  legsEl.innerHTML = Object.keys(cityNames).map((c) =>
    `<button class="leg" type="button" data-city="${c}" data-leg="${c}"><svg viewBox="0 0 30 22" aria-hidden="true">${glyphs[c]}</svg>${cityNames[c]}</button>`).join("");
  const segs = Object.keys(cityNames).map((c) => `<i data-city="${c}"></i>`).join("");
  $(".asphalt").innerHTML = segs + `<div class="asphalt-fill">${segs}</div>`;
  const stops = $$(".stop");
  const legs = $$(".leg");

  function layout() {
    at = narrow.matches ? [10, 27, 41.5, 56, 70.5, 89] : [10, 29, 43, 57, 71, 90];
    const edges = narrow.matches ? [0, 19, 79.5, 100] : [0, 20, 80.5, 100];
    stops.forEach((s, i) => s.style.setProperty("--at", at[i] + "%"));
    [...legs, ...$$(".asphalt i")].forEach((l, n) => { const i = n % 3; l.style.setProperty("--a", edges[i] + "%"); l.style.setProperty("--b", edges[i + 1] + "%"); });
    if (index >= 0) place(at[index]);
  }
  const peek = $(".peek");
  function place(x) {
    route.style.setProperty("--x", x + "%");
    const gap = narrow.matches ? 12 : 6;
    peek.classList.toggle("duck", Math.abs(x - (narrow.matches ? 63.2 : 50)) < gap);
  }

  function go(i, opts = {}) {
    i = Math.max(0, Math.min(chapters.length - 1, i));
    if (!opts.hold) place(at[i]);
    if (i === index) return;
    const back = index >= 0 && i < index;
    if (index >= 0) {
      car.classList.remove("nudge", "moving", "rev");
      car.classList.toggle("back", back);
      void car.offsetWidth;
      car.classList.add("moving");
    }
    index = i;
    const ch = chapters[i];
    const city = ch.dataset.city;
    route.parentElement.style.setProperty("--dir", back ? "-40px" : "40px");
    chapters.forEach((c, n) => {
      c.classList.toggle("is-on", n === i);
      c.inert = n !== i;
    });
    $$("img", ch).forEach((img) => { img.loading = "eager"; });
    stops.forEach((s, n) => { s.classList.toggle("is-on", n === i); s.classList.toggle("is-past", n < i); });
    legs.forEach((l) => l.classList.toggle("is-on", l.dataset.leg === city));
    document.body.dataset.city = city;
    car.setAttribute("aria-valuenow", i + 1);
    car.setAttribute("aria-valuetext", cityNames[city] + ", " + $("h2", ch).textContent + (i ? ", " + ch.dataset.label : ""));
    if (!opts.silent) history.replaceState(null, "", "#" + ids[i]);
  }

  layout();
  narrow.addEventListener("change", layout);

  const nearest = (x) => at.reduce((best, v, i) => (Math.abs(v - x) < Math.abs(at[best] - x) ? i : best), 0);
  const pct = (e) => { const r = track.getBoundingClientRect(); return Math.max(at[0], Math.min(at[at.length - 1], ((e.clientX - r.left) / r.width) * 100)); };

  let drag = null;
  track.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || e.target.closest(".peek")) return;
    drag = { x: e.clientX, moved: false, id: e.pointerId };
    track.setPointerCapture(e.pointerId);
    if (e.pointerType === "mouse") { e.preventDefault(); car.focus({ preventScroll: true }); }
  });
  track.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.moved && Math.abs(e.clientX - drag.x) < 6) return;
    drag.moved = true;
    route.classList.add("dragging");
    const x = pct(e);
    place(x);
    go(nearest(x), { hold: true });
  });
  const end = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const moved = drag.moved;
    drag = null;
    route.classList.remove("dragging");
    if (moved) place(at[index]);
    else if (e.type === "pointerup") go(nearest(pct(e)));
  };
  track.addEventListener("pointerup", end);
  track.addEventListener("pointercancel", end);
  stops.forEach((s, i) => s.addEventListener("click", (e) => { if (e.detail === 0) go(i); }));
  legs.forEach((l) => l.addEventListener("click", () => go(ids.indexOf(cityStops[l.dataset.leg]))));

  document.addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || $("#lightbox").open) return;
    const onCar = e.target === car;
    const r = route.getBoundingClientRect();
    if (!onCar && (r.bottom < 0 || r.top > innerHeight)) return;
    const keys = onCar ? { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 } : { ArrowRight: 1, ArrowLeft: -1 };
    if (keys[e.key]) { e.preventDefault(); go(index + keys[e.key]); }
    else if (onCar && e.key === "Home") { e.preventDefault(); go(0); }
    else if (onCar && e.key === "End") { e.preventDefault(); go(ids.length - 1); }
  });

  const deck = $("#chapters");
  let start = null;
  deck.addEventListener("pointerdown", (e) => {
    swiped = false;
    if (e.target.closest(".spread")) start = { x: e.clientX, y: e.clientY };
  });
  window.addEventListener("pointerup", (e) => {
    if (!start) return;
    const dx = e.clientX - start.x, dy = e.clientY - start.y;
    start = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      swiped = true;
      setTimeout(() => { swiped = false; }, 50);
      go(index + (dx < 0 ? 1 : -1));
    }
  });
  window.addEventListener("pointercancel", () => { start = null; });

  function fromHash() {
    let h = location.hash.slice(1).toLowerCase();
    try { h = decodeURIComponent(h); } catch (e) {}
    h = h.replace(/^(y(?=\d)|stop-|room-)/, "");
    const id = cityStops[h] || (h === "san-francisco" ? "2026" : h);
    const i = ids.indexOf(id);
    if (i >= 0) { go(i, { silent: true }); window.scrollTo({ top: 0, behavior: "instant" }); return true; }
    const target = aliases[h] ? $("#" + aliases[h]) : (location.hash.startsWith("#room-") ? document.getElementById(h) : null);
    if (target) target.scrollIntoView({ behavior: "instant" });
    return false;
  }
  $$(".city-link").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); go(ids.indexOf(cityStops[a.dataset.city])); }));
  if (!fromHash()) { go(0, { silent: true }); car.classList.add("nudge"); }
  document.documentElement.classList.add("ready");
  window.addEventListener("hashchange", fromHash);
  window.addEventListener("load", () => setTimeout(() => $$("img", deck).forEach((img) => { img.loading = "eager"; }), 800));
}

function initReveal() {
  if (calm.matches || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }), { rootMargin: "0px 0px -8% 0px" });
  $$(".section-head, .place, .work-grid, .lists, .finds, .writing-grid, .note, .photo-block").forEach((el) => {
    if (el.getBoundingClientRect().top > innerHeight) { el.classList.add("reveal"); io.observe(el); }
  });
}

$$("[data-ago]").forEach((el) => { el.textContent = agoLabel(el.dataset.ago); });
renderClock();
setInterval(renderClock, 30000);
const clockBtn = $("#clock");
if (clockBtn) clockBtn.addEventListener("click", () => {
  zoneIndex = (zoneIndex + 1) % zones.length;
  renderClock();
  toast("It is " + $("[data-clock]").textContent + " in " + zones[zoneIndex][2] + ".");
});
initPhotos();
initFinds();
initRoad();
initReveal();
