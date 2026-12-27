const years = {
  mumbai: {
    title: "Mumbai",
    body: [
      "I grew up in Mumbai, in a Gujarati family, and went to St. Xavier's. I could not read English properly until 5th grade.",
      "In 8th grade I decided I wanted to go to college in the US. I played 5 LAN CS:GO tournaments there, and Mumbai is still home.",
      "In October 2026 I surprised my parents in Mumbai. It was my first trip home in four years."
    ],
    photos: [
      ["images/mumbai-roofs.jpg", "Mumbai, from above the rooftops."],
      ["images/mumbai-night.jpg", "The Mumbai skyline at night."],
      ["images/mumbai-flight.jpg", "At SFO, flying home to surprise my parents."],
      ["images/mumbai-airport.jpg", "Landing back in Mumbai."],
      ["images/mumbai-home.jpg", "Home in Mumbai."],
      ["images/mumbai-mom.jpg", "Home with my mom, after four years."],
      ["images/mumbai-cake-mom.jpg", "Mom feeding me cake, at home in Mumbai."],
      ["images/mumbai-table.jpg", "A night out in Mumbai."]
    ]
  },
  y2022: {
    title: "2022, leaving",
    body: [
      "In August 2022 I left India at 18, with two suitcases, to attend the University of Nebraska-Lincoln. I was the first in my family to leave India for college.",
      "I came on a Global Laureate Scholarship. I knew almost nobody. Freshman year I also started my first job, at Chick-fil-A."
    ],
    photos: [
      ["images/lincoln-suitcases.jpg", "Landing in America, with the bags."],
      ["images/lincoln-chickfila.jpg", "A shift at Chick-fil-A in Lincoln."],
      ["images/lincoln-kiewit.jpg", "Outside Kiewit Hall."]
    ]
  },
  y2023: {
    title: "2023, learning by building",
    body: [
      "Freshman year was rough. I failed classes and was put on academic probation. I turned it around.",
      "I kept working while I studied, joined VEXU Robotics, and started treating software as something I could make, not only something I could study."
    ],
    photos: [
      ["images/lincoln-late.jpg", "A late night of building."],
      ["images/lincoln-chickfila.jpg", "Work that paid the bills while school caught up."],
      ["images/lincoln-friends.jpg", "Friends from those years."]
    ]
  },
  y2024: {
    title: "2024, entering the industry",
    body: [
      "In February 2024 I started at Ameritas, working on software engineering and automation.",
      "Finding that first engineering role was not easy. I applied widely, built projects, and kept showing up. The lesson was persistence, and making my own openings."
    ],
    photos: [
      ["images/lincoln-ameritas.jpg", "First day at Ameritas."],
      ["images/lincoln-ameritas-office.jpg", "The Ameritas building in Lincoln."],
      ["images/lincoln-late.jpg", "Evenings after the workday."]
    ]
  },
  y2025: {
    title: "2025, becoming a founder",
    body: [
      "In 2025 I worked at Opendorse, then in University of Nebraska System IT, and led a student capstone with DPA Auctions.",
      "In June I started TasksMind while I was still in school. It began as a meeting assistant. By the end of the year the work was moving toward engineering agents.",
      "That winter I spent a short residency in San Francisco with Dedalus Labs, and saw the city as a place I might actually live."
    ],
    photos: [
      ["images/work-desk.jpg", "Building, between classes and the company."],
      ["images/lincoln-portrait.jpg", "Still in Lincoln, while the company was starting."],
      ["images/sf-sfo.jpg", "Arriving in San Francisco."]
    ]
  },
  y2026: {
    title: "2026, San Francisco",
    body: [
      "In May 2026 I moved to San Francisco to build TasksMind full time. I joined Forum Ventures as a Founder in Residence, then the 16VC Summer Founder Fellowship.",
      "I graduated from the University of Nebraska-Lincoln with a B.S. in Data Science and a minor in Computer Science. My parents watched from India.",
      "From side projects in Nebraska to a company in San Francisco, the useful lesson is the same. You do not need the whole plan before you start."
    ],
    photos: [
      ["images/lincoln-diploma.jpg", "Graduation day, with the diploma."],
      ["images/lincoln-grad-stage.jpg", "Walking at graduation."],
      ["images/sf-bridge.jpg", "The Golden Gate."],
      ["images/sf-techweek.jpg", "A San Francisco street, early in the move."],
      ["images/sf-rain.jpg", "Driving in San Francisco rain, back from Mumbai."],
      ["images/team.jpg", "The team, in the city."]
    ]
  }
};

const yearOrder = ["mumbai", "y2022", "y2023", "y2024", "y2025", "y2026"];
const yearLabels = {
  mumbai: "Mumbai",
  y2022: "2022",
  y2023: "2023",
  y2024: "2024",
  y2025: "2025",
  y2026: "2026"
};

const keepsakes = {
  baxate: "Baxate is my cat.",
  paneer: "Vegetarian, and a big paneer fan.",
  cs: "I played 5 LAN CS:GO tournaments in Mumbai.",
  messi: "Messi and Argentina.",
  drive: "I like driving, the gym, and travel. I used to hate reading. Now I love it.",
  home: "October 2026: first trip home to Mumbai in four years, and a surprise for my parents."
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

function toast(message) {
  const el = $("#toast");
  if (!el) return;
  el.hidden = false;
  el.textContent = message;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => { el.hidden = true; }, 2800);
}

const clockZones = [
  ["America/Los_Angeles", "PT", "San Francisco"],
  ["Asia/Kolkata", "IST", "Mumbai"],
  ["America/Chicago", "CT", "Lincoln"]
];
let clockIndex = 0;

function agoLabel(iso) {
  const then = new Date(iso).getTime();
  const mins = Math.max(0, Math.round((Date.now() - then) / 60000));
  if (mins < 60) return mins <= 1 ? "just now" : mins + " min ago";
  const hours = Math.round(mins / 60);
  if (hours < 24) return hours === 1 ? "1 hour ago" : hours + " hours ago";
  const days = Math.round(hours / 24);
  if (days < 30) return days === 1 ? "1 day ago" : days + " days ago";
  const months = Math.round(days / 30);
  return months === 1 ? "1 mo ago" : months + " mos ago";
}

function renderAgo() {
  $$("[data-ago]").forEach((el) => {
    const label = agoLabel(el.dataset.ago);
    el.textContent = el.classList.contains("edited") ? "edited " + label : label;
  });
}

function renderClock() {
  const [zone, abbr] = clockZones[clockIndex];
  const label = new Intl.DateTimeFormat("en-US", {
    timeZone: zone,
    hour: "numeric",
    minute: "2-digit",
    hour12: true
  }).format(new Date());
  $$("[data-clock]").forEach((el) => { el.textContent = label + " " + abbr; });
}

function initClock() {
  const btn = $("#clock");
  if (!btn) return;
  btn.addEventListener("click", () => {
    clockIndex = (clockIndex + 1) % clockZones.length;
    renderClock();
    toast(clockZones[clockIndex][2] + " time.");
  });
}

function initView() {
  const btn = $("#view-toggle");
  const apply = (mode) => {
    document.body.classList.toggle("text-mode", mode === "text");
    if (btn) btn.textContent = mode === "text" ? "Wallpaper" : "Text";
    localStorage.setItem("vp-view", mode);
  };
  apply(localStorage.getItem("vp-view") === "text" ? "text" : "wallpaper");
  if (!btn) return;
  btn.addEventListener("click", () => {
    apply(document.body.classList.contains("text-mode") ? "wallpaper" : "text");
  });
}

function initEggs() {
  const words = {
    baxate: "Baxate heard that.",
    paneer: "Paneer is still the favorite.",
    mumbai: "Mumbai is still home.",
    lincoln: "Lincoln is where college happened.",
    vatsal: "You found the name."
  };
  let typed = "";
  document.addEventListener("keydown", (e) => {
    if (e.key.length !== 1 || e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    typed = (typed + e.key.toLowerCase()).slice(-12);
    Object.keys(words).forEach((word) => {
      if (typed.endsWith(word)) toast(words[word]);
    });
  });
  const mark = $(".mark");
  let taps = 0;
  let tapTimer = 0;
  if (mark) {
    mark.addEventListener("click", (e) => {
      taps += 1;
      clearTimeout(tapTimer);
      tapTimer = setTimeout(() => { taps = 0; }, 900);
      if (taps >= 3) {
        e.preventDefault();
        taps = 0;
        toast("Still figuring things out. Still building.");
      }
    });
  }
  const fine = $("#fine-print");
  if (fine) {
    fine.addEventListener("click", () => toast("A few things on this page are meant to be found."));
  }
}

function openPhoto(src, caption) {
  const box = $("#lightbox");
  const img = $("#lightbox-img");
  img.hidden = false;
  img.src = src;
  img.alt = caption;
  $("#lightbox-cap").textContent = caption;
  if (typeof box.showModal === "function") box.showModal();
}

function bindPhotoButtons(root) {
  $$(".photo-open", root).forEach((btn) => {
    btn.addEventListener("click", () => openPhoto(btn.dataset.full, btn.dataset.cap));
  });
}

function showYear(id) {
  const year = years[id];
  $$(".year").forEach((btn) => btn.setAttribute("aria-selected", btn.dataset.year === id ? "true" : "false"));
  $("#journey-story").innerHTML = "<h3>" + year.title + "</h3>" + year.body.map((p) => "<p>" + p + "</p>").join("");
  const gallery = $("#journey-gallery");
  gallery.innerHTML = year.photos.map(([src, cap]) => {
    return "<figure><button class=\"photo-open\" type=\"button\" data-full=\"" + src + "\" data-cap=\"" + cap + "\"><img src=\"" + src + "\" alt=\"" + cap + "\" loading=\"lazy\"></button><figcaption>" + cap + "</figcaption></figure>";
  }).join("");
  bindPhotoButtons(gallery);
}

function openSite() {
  $("#cover").hidden = true;
  $("#site").hidden = false;
  sessionStorage.setItem("vp-open", "1");
  $("#main").focus({ preventScroll: true });
}

function initCover() {
  if (!$("#cover")) return;
  if (sessionStorage.getItem("vp-open") === "1") {
    $("#cover").hidden = true;
    $("#site").hidden = false;
  }
  $("#open-map").addEventListener("click", openSite);
  $("#open-me").addEventListener("click", openSite);
}

function initJourney() {
  const list = $("#years");
  list.innerHTML = yearOrder.map((id) => {
    return "<button class=\"year\" type=\"button\" role=\"tab\" data-year=\"" + id + "\" aria-selected=\"false\">" + yearLabels[id] + "</button>";
  }).join("");
  $$(".year").forEach((btn) => btn.addEventListener("click", () => showYear(btn.dataset.year)));
  showYear("mumbai");
}

function initKeepsakes() {
  $$("[data-keep]").forEach((btn) => {
    btn.addEventListener("click", () => toast(keepsakes[btn.dataset.keep]));
  });
}

function initPhotos() {
  bindPhotoButtons(document);
  const box = $("#lightbox");
  if (!box) return;
  const closePhoto = () => {
    box.close();
    const img = $("#lightbox-img");
    img.removeAttribute("src");
    img.hidden = true;
  };
  $("#lightbox-close").addEventListener("click", closePhoto);
  box.addEventListener("click", (e) => {
    if (e.target === box) closePhoto();
  });
  box.addEventListener("close", () => {
    const img = $("#lightbox-img");
    img.removeAttribute("src");
    img.hidden = true;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initCover();
  initPhotos();
  if ($("#years")) initJourney();
  initKeepsakes();
  initClock();
  initView();
  initEggs();
  renderClock();
  renderAgo();
  setInterval(renderClock, 30000);
});
