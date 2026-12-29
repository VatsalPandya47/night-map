const road = [
  ["mumbai", "mumbai", "images/mumbai-night.jpg", "Mumbai at night, from the road."],
  ["mumbai", "mumbai", "images/mumbai-roofs.jpg", "Mumbai, from above the rooftops."],
  ["mumbai", "mumbai", "images/mumbai-home.jpg", "Home in Mumbai."],
  ["mumbai", "mumbai", "images/mumbai-cake-mom.jpg", "Mom feeding me cake, at home in Mumbai."],
  ["mumbai", "mumbai", "images/mumbai-flight.jpg", "At SFO, flying home to surprise my parents."],
  ["mumbai", "mumbai", "images/mumbai-airport.jpg", "Landing back in Mumbai."],
  ["lincoln", "y2022", "images/lincoln-suitcases.jpg", "Landing in America, with the bags."],
  ["lincoln", "y2022", "images/lincoln-chickfila.jpg", "A shift at Chick-fil-A in Lincoln."],
  ["lincoln", "y2022", "images/cover-lincoln.jpg", "Kiewit Hall, University of Nebraska-Lincoln."],
  ["lincoln", "y2023", "images/lincoln-late.jpg", "A late night of building."],
  ["lincoln", "y2023", "images/lincoln-friends.jpg", "Friends from those years."],
  ["lincoln", "y2024", "images/lincoln-ameritas.jpg", "First day at Ameritas."],
  ["lincoln", "y2024", "images/lincoln-ameritas-office.jpg", "The Ameritas building in Lincoln."],
  ["lincoln", "y2025", "images/work-desk.jpg", "Building, between classes and the company."],
  ["lincoln", "y2025", "images/lincoln-portrait.jpg", "Still in Lincoln, while the company was starting."],
  ["sf", "y2025", "images/sf-sfo.jpg", "Arriving in San Francisco."],
  ["lincoln", "y2026", "images/lincoln-diploma.jpg", "Graduation day, with the diploma."],
  ["lincoln", "y2026", "images/lincoln-grad-stage.jpg", "Walking at graduation."],
  ["sf", "y2026", "images/sf-street.jpg", "A street in San Francisco."],
  ["sf", "y2026", "images/sf-bridge.jpg", "The Golden Gate."],
  ["sf", "y2026", "images/sf-walk.jpg", "A Sunday morning walk."],
  ["sf", "y2026", "images/sf-pacifica.jpg", "Pacifica, on a Saturday drive."],
  ["sf", "y2026", "images/sf-rain.jpg", "Driving in San Francisco rain, back from Mumbai."],
  ["sf", "y2026", "images/sf-coast.jpg", "The coast, a short drive from the city."],
  ["sf", "y2026", "images/team.jpg", "The team, in the city."]
];

const years = {
  mumbai: {
    title: "Mumbai",
    body: [
      "I grew up in Mumbai, in a Gujarati family, and went to St. Xavier's. I could not read English properly until 5th grade.",
      "In 8th grade I decided I wanted to go to college in the US. I played 5 LAN CS:GO tournaments there, and Mumbai is still home.",
      "In October 2026 I surprised my parents in Mumbai. It was my first trip home in four years."
    ]
  },
  y2022: {
    title: "2022, leaving",
    body: [
      "In August 2022 I left India at 18, with two suitcases, to attend the University of Nebraska-Lincoln. I was the first in my family to leave India for college.",
      "I came on a Global Laureate Scholarship. I knew almost nobody. Freshman year I also started my first job, at Chick-fil-A."
    ]
  },
  y2023: {
    title: "2023, learning by building",
    body: [
      "Freshman year was rough. I failed classes and was put on academic probation. I turned it around.",
      "I kept working while I studied, joined VEXU Robotics, and started treating software as something I could make, not only something I could study."
    ]
  },
  y2024: {
    title: "2024, entering the industry",
    body: [
      "In February 2024 I started at Ameritas, working on software engineering and automation.",
      "Finding that first engineering role was not easy. I applied widely, built projects, and kept showing up. The lesson was persistence, and making my own openings."
    ]
  },
  y2025: {
    title: "2025, becoming a founder",
    body: [
      "In 2025 I worked at Opendorse, then in University of Nebraska System IT, and led a student capstone with DPA Auctions.",
      "In June I started tasksmind while I was still in school. It began as a meeting assistant. By the end of the year the work was moving toward engineering agents.",
      "That winter I spent a short residency in San Francisco with Dedalus Labs, and saw the city as a place I might actually live."
    ]
  },
  y2026: {
    title: "2026, San Francisco",
    body: [
      "In May 2026 I moved to San Francisco to build tasksmind full time. I joined Forum Ventures as a Founder in Residence, then the 16VC Summer Founder Fellowship.",
      "I graduated from the University of Nebraska-Lincoln with a B.S. in Data Science and a minor in Computer Science. My parents watched from India.",
      "From side projects in Nebraska to a company in San Francisco, the useful lesson is the same. You do not need the whole plan before you start."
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
const cityLabels = {
  mumbai: "Mumbai",
  lincoln: "Lincoln",
  sf: "San Francisco"
};
const cityHash = {
  mumbai: "mumbai",
  lincoln: "lincoln",
  sf: "sf"
};

const keepsakes = {
  baxate: "Baxate is my cat.",
  paneer: "Vegetarian, and a big paneer fan.",
  cs: "I played 5 LAN CS:GO tournaments in Mumbai.",
  messi: "Messi and Argentina.",
  drive: "I like driving, the gym, and travel. I used to hate reading. Now I love it.",
  home: "October 2026: first trip home to Mumbai in four years, and a surprise for my parents."
};

const hashTargets = {
  home: "start",
  about: "start",
  journey: "road",
  building: "work",
  desk: "work",
  life: "life",
  small: "small",
  writing: "writing",
  hello: "hello",
  mumbai: "mumbai",
  lincoln: "lincoln",
  sf: "sf",
  road: "road",
  work: "work"
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

let roadIndex = 0;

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

function cycleClock() {
  clockIndex = (clockIndex + 1) % clockZones.length;
  renderClock();
  toast(clockZones[clockIndex][2] + " time.");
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
    mark.addEventListener("click", () => {
      taps += 1;
      clearTimeout(tapTimer);
      tapTimer = setTimeout(() => { taps = 0; }, 900);
      if (taps >= 3) {
        taps = 0;
        toast("Still figuring things out. Still building.");
      }
    });
  }
  const fine = $("#fine-print");
  if (fine) fine.addEventListener("click", () => toast("A few things on this page are meant to be found."));
}

function openPhoto(src, caption) {
  const box = $("#lightbox");
  const img = $("#lightbox-img");
  if (!box || !img) return;
  img.hidden = false;
  img.src = src;
  img.alt = caption;
  $("#lightbox-cap").textContent = caption;
  if (typeof box.showModal === "function") box.showModal();
}

function bindPhotoButtons(root) {
  $$(".photo-open", root).forEach((btn) => {
    if (btn.dataset.bound === "1") return;
    btn.dataset.bound = "1";
    btn.addEventListener("click", () => openPhoto(btn.dataset.full, btn.dataset.cap));
  });
}

function showYear(id) {
  const year = years[id];
  const story = $("#year-story");
  if (!year || !story) return;
  $$(".year").forEach((btn) => btn.setAttribute("aria-selected", btn.dataset.year === id ? "true" : "false"));
  story.innerHTML = "<h3>" + year.title + "</h3>" + year.body.map((p) => "<p>" + p + "</p>").join("");
}

function setCityTabs(city) {
  $$(".stop").forEach((btn) => btn.setAttribute("aria-selected", btn.dataset.city === city ? "true" : "false"));
}

function scrollFrameIntoView(index) {
  const frame = $('.frame[data-index="' + index + '"]');
  const strip = $("#road-strip");
  if (!frame || !strip) return;
  const left = frame.offsetLeft - (strip.clientWidth / 2) + (frame.clientWidth / 2);
  strip.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
}

function showRoad(index, options) {
  const opts = options || {};
  if (!road.length) return;
  roadIndex = (index + road.length) % road.length;
  const [city, year, src, cap] = road[roadIndex];
  const img = $("#stage-img");
  const open = $("#stage-open");
  if (img) {
    img.src = src;
    img.alt = cap;
  }
  if (open) {
    open.dataset.full = src;
    open.dataset.cap = cap;
  }
  const cityEl = $("#stage-city");
  const capEl = $("#stage-cap");
  if (cityEl) cityEl.textContent = cityLabels[city];
  if (capEl) capEl.textContent = cap;
  $$(".frame").forEach((btn) => {
    btn.setAttribute("aria-current", Number(btn.dataset.index) === roadIndex ? "true" : "false");
  });
  const strip = $("#road-strip");
  if (strip) {
    strip.setAttribute("aria-valuenow", String(roadIndex + 1));
    strip.setAttribute("aria-valuemax", String(road.length));
    strip.setAttribute("aria-valuetext", cityLabels[city] + ". " + cap);
  }
  setCityTabs(city);
  showYear(year);
  if (opts.scrollStrip !== false) scrollFrameIntoView(roadIndex);
  if (opts.scrollCity) {
    const section = $("#" + cityHash[city]);
    if (section) section.scrollIntoView({ block: "start" });
  }
}

function firstIndexFor(kind, value) {
  return road.findIndex((item) => item[kind === "city" ? 0 : 1] === value);
}

function buildRoad() {
  const track = $("#road-track");
  if (!track) return;
  track.innerHTML = road.map((item, index) => {
    const city = cityLabels[item[0]];
    return "<button class=\"frame\" type=\"button\" data-index=\"" + index + "\" aria-current=\"false\" aria-label=\"" + city + ". " + item[3] + "\"><img src=\"" + item[2] + "\" alt=\"\" width=\"108\" height=\"78\" loading=\"lazy\"><span>" + city + "</span></button>";
  }).join("");
  $$(".frame", track).forEach((btn) => {
    btn.addEventListener("click", () => showRoad(Number(btn.dataset.index)));
  });
}

function initYears() {
  const list = $("#years");
  if (!list) return;
  list.innerHTML = yearOrder.map((id) => {
    return "<button class=\"year\" type=\"button\" role=\"tab\" data-year=\"" + id + "\" aria-selected=\"false\">" + yearLabels[id] + "</button>";
  }).join("");
  $$(".year", list).forEach((btn) => {
    btn.addEventListener("click", () => {
      const index = firstIndexFor("year", btn.dataset.year);
      if (index >= 0) showRoad(index);
    });
  });
}

function initDrive() {
  if (!$("#road-strip")) return;
  buildRoad();
  initYears();
  showRoad(0, { scrollStrip: false });
  $("#road-back").addEventListener("click", () => showRoad(roadIndex - 1));
  $("#road-ahead").addEventListener("click", () => showRoad(roadIndex + 1));
  $$(".stop").forEach((btn) => {
    btn.addEventListener("click", () => {
      const index = firstIndexFor("city", btn.dataset.city);
      if (index >= 0) showRoad(index);
    });
  });
  const strip = $("#road-strip");
  strip.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      showRoad(roadIndex + 1);
    }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      showRoad(roadIndex - 1);
    }
    if (e.key === "Home") {
      e.preventDefault();
      showRoad(0);
    }
    if (e.key === "End") {
      e.preventDefault();
      showRoad(road.length - 1);
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    const tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "BUTTON" || e.target === strip) return;
    if ($("#lightbox") && $("#lightbox").open) return;
    e.preventDefault();
    showRoad(roadIndex + (e.key === "ArrowRight" ? 1 : -1));
  });
}

function initHash() {
  const go = () => {
    const hash = location.hash.replace("#", "");
    const id = hashTargets[hash];
    if (!id) return;
    const section = $("#" + id);
    if (section) section.scrollIntoView({ block: "start", behavior: "auto" });
    if (id === "mumbai" || id === "lincoln" || id === "sf") {
      const index = firstIndexFor("city", id);
      if (index >= 0) showRoad(index, { scrollCity: false });
    }
  };
  go();
  window.addEventListener("hashchange", go);
  window.addEventListener("load", go);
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

function initKeeps() {
  $$("[data-keep]").forEach((btn) => {
    btn.addEventListener("click", () => toast(keepsakes[btn.dataset.keep]));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initDrive();
  initPhotos();
  initEggs();
  initKeeps();
  initHash();
  const clockBtn = $("#clock");
  if (clockBtn) clockBtn.addEventListener("click", cycleClock);
  renderClock();
  renderAgo();
  setInterval(renderClock, 30000);
});
