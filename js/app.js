const places = {
  mumbai: {
    title: "Mumbai",
    body: [
      "I grew up in Mumbai and went to St. Xavier's. I could not read English properly until 5th grade.",
      "In 8th grade I decided I wanted to go to college in the US. I played 5 LAN CS:GO tournaments there, and Mumbai is still home.",
      "In October 2026 I surprised my parents in Mumbai. It was my first trip home in four years."
    ],
    photos: [
      ["images/mumbai-roofs.jpg", "Mumbai, from above the rooftops."],
      ["images/mumbai-night.jpg", "The Mumbai skyline at night."],
      ["images/mumbai-flight.jpg", "At SFO, flying home to surprise my parents.", "center 18%"],
      ["images/mumbai-airport.jpg", "Landing back in Mumbai."],
      ["images/mumbai-airport-hello.jpg", "Coming home."],
      ["images/mumbai-home.jpg", "Home in Mumbai."],
      ["images/mumbai-mom.jpg", "Home with my mom, after four years."],
      ["images/mumbai-cake.jpg", "Birthday cake at home."],
      ["images/mumbai-cake-mom.jpg", "Mom feeding me cake, at home in Mumbai."],
      ["images/mumbai-mirror.jpg", "A quiet morning at home."],
      ["images/mumbai-table.jpg", "A night out in Mumbai."]
    ]
  },
  lincoln: {
    title: "Lincoln",
    body: [
      "In 2022 I left India at 18 on a student visa and a scholarship to attend the University of Nebraska-Lincoln. I was the first in my family to leave India for college.",
      "Freshman year I failed classes and was put on academic probation. I turned it around. From freshman through junior year I worked at Chick-fil-A in Lincoln to pay bills, and I landed 5 internships before graduating. My parents watched the US graduation live from India.",
      "During a 2024 internship at Ameritas, and while building full-stack products at Opendorse, I kept seeing senior engineers paged at 2 AM for the same alerts, and customers waiting on simple bugs. In 2025, still a student, I started tasksmind as a 2 AM Google Doc in Lincoln."
    ],
    photos: [
      ["images/lincoln-suitcases.jpg", "Landing in America, with the bags."],
      ["images/lincoln-chickfila.jpg", "A shift at Chick-fil-A in Lincoln."],
      ["images/lincoln-ameritas.jpg", "First day at Ameritas.", "center 18%"],
      ["images/lincoln-ameritas-office.jpg", "The Ameritas office."],
      ["images/lincoln-late.jpg", "A late night of building."],
      ["images/lincoln-diploma.jpg", "Graduation day, with the diploma.", "center 8%"],
      ["images/lincoln-kiewit.jpg", "Outside Kiewit Hall, College of Engineering.", "center 28%"],
      ["images/lincoln-portrait.jpg", "Graduation stole, in front of Kiewit Hall.", "center 22%"],
      ["images/lincoln-grad-stage.jpg", "Walking at graduation."],
      ["images/lincoln-friends.jpg", "After the ceremony.", "center 18%"]
    ]
  },
  sf: {
    title: "San Francisco",
    body: [
      "In May 2026 I drove about 1,600 miles from Nebraska to San Francisco with my cofounder Chiradeep Debnath.",
      "I came to the US with no network. No Stanford, no YC, no ex-Palantir group chat. I earned my way in.",
      "In December 2025 I was accepted into the Dedalus Labs Break In Program, and I co-hosted AI Music GenJam, Sonura Studio, at The Residency in SF."
    ],
    photos: [
      ["images/sf-bridge.jpg", "The Golden Gate."],
      ["images/sf-july.jpg", "Fourth of July, with the team."],
      ["images/sf-coast.jpg", "On the coast."],
      ["images/sf-pacifica.jpg", "Pacifica, on a Saturday drive."],
      ["images/sf-downtown.jpg", "Downtown San Francisco.", "center 28%"],
      ["images/sf-street.jpg", "A streetcar on Market Street."],
      ["images/sf-hill.jpg", "A San Francisco hill, looking down the street."],
      ["images/sf-walk.jpg", "A Sunday morning walk."],
      ["images/sf-techweek.jpg", "A Tech Week day in San Francisco.", "center 22%"],
      ["images/sf-sfo.jpg", "Dropping Chiradeep at SFO.", "center 22%"],
      ["images/sf-dinner.jpg", "Break In anniversary dinner."]
    ]
  }
};

const chips = {
  Slack: "A customer report can start here.",
  GitHub: "The fix lands as a pull request for a human engineer to approve.",
  Sentry: "A report can also start from Sentry.",
  Jira: "A report can start from Jira.",
  Linear: "A report can start from Linear.",
  Vercel: "Deploy context is part of the investigation.",
  PagerDuty: "The work sits next to the tools teams already use on call.",
  Datadog: "Logs and traces are part of finding the root cause.",
  MCP: "A hosted tasksmind MCP went live in Claude Code on November 30, 2026."
};

const beliefs = [
  ["Root cause is the hard part.", "Writing a fix is getting cheap. Understanding what actually broke across code, infrastructure, logs, and recent deploys is the hard part."],
  ["Reliability is not a benchmark.", "What matters is whether engineers trust an agent's pull requests enough to ship them to production."],
  ["Outcomes, not prompts.", "A customer bug should start the investigation on its own, with a human approving before anything ships."],
  ["Merged is not shipped.", "Telling a customer the bug is fixed before the deploy is live breaks trust."],
  ["Price the outcome.", "Seats charge you for hiring engineers. Tokens push agents to read fewer logs. Pricing should follow outcomes."],
  ["Watch the product in the room.", "In person beats a call for product feedback. Watching someone actually use the product shows what a call hides."]
];

const keepsakes = {
  baxate: "Baxate is my cat. Click received. He would like the credit.",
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
  el.hidden = false;
  el.textContent = message;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => { el.hidden = true; }, 3200);
}

function sfParts() {
  const fmt = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Los_Angeles",
    hour: "numeric",
    minute: "2-digit",
    hour12: true
  });
  const hourFmt = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Los_Angeles",
    hour: "numeric",
    hour12: false
  });
  return { label: fmt.format(new Date()), hour: Number(hourFmt.format(new Date())) };
}

function renderClock() {
  const { label, hour } = sfParts();
  $$("[data-clock]").forEach((el) => { el.textContent = label + " PT"; });
  const late = hour >= 21 || hour < 5;
  const note = $("#late-note");
  if (note) note.hidden = !late;
}

function setNight(on) {
  document.body.classList.toggle("night", on);
  const btn = $("#night-btn");
  if (btn) {
    btn.setAttribute("aria-pressed", on ? "true" : "false");
    btn.textContent = on ? "Day" : "2 AM";
  }
  localStorage.setItem("vp-night", on ? "1" : "0");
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

function showPlace(id) {
  const place = places[id];
  $$(".city").forEach((btn) => btn.setAttribute("aria-pressed", btn.dataset.place === id ? "true" : "false"));
  const story = $("#story");
  story.innerHTML = "<h4>" + place.title + "</h4>" + place.body.map((p) => "<p>" + p + "</p>").join("");
  const gallery = $("#place-gallery");
  gallery.innerHTML = place.photos.map(([src, cap, pos]) => {
    const position = pos ? " style=\"object-position:" + pos + "\"" : "";
    return "<figure><button class=\"photo-open\" type=\"button\" data-full=\"" + src + "\" data-cap=\"" + cap + "\"><img src=\"" + src + "\" alt=\"" + cap + "\" loading=\"lazy\"" + position + "></button><figcaption>" + cap + "</figcaption></figure>";
  }).join("");
  bindPhotoButtons(gallery);
}

function openSite(place) {
  $("#cover").hidden = true;
  $("#site").hidden = false;
  sessionStorage.setItem("vp-open", "1");
  if (place) {
    showPlace(place);
    $("#road").scrollIntoView({ block: "start" });
  }
  $("#main").focus({ preventScroll: true });
}

function initCover() {
  if (sessionStorage.getItem("vp-open") === "1") {
    $("#cover").hidden = true;
    $("#site").hidden = false;
  } else {
    $("#cover").hidden = false;
    $("#site").hidden = true;
  }
  $("#open-map").addEventListener("click", () => openSite());
  $$("[data-open-place]").forEach((btn) => {
    btn.addEventListener("click", () => openSite(btn.dataset.openPlace));
  });
}

function initNav() {
  const menu = $("#menu-btn");
  const nav = $("#nav");
  menu.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", open ? "true" : "false");
  });
  nav.addEventListener("click", (e) => {
    if (e.target.matches("a")) {
      nav.classList.remove("open");
      menu.setAttribute("aria-expanded", "false");
    }
  });
}

function initPlaces() {
  $$(".city").forEach((btn) => btn.addEventListener("click", () => showPlace(btn.dataset.place)));
  showPlace("sf");
  let taps = 0;
  $("#route-line").addEventListener("click", () => {
    taps += 1;
    if (taps >= 3) {
      toast("No Stanford, no YC, no ex-Palantir group chat.");
      taps = 0;
    }
  });
}

function initChips() {
  const note = $("#chip-note");
  $$(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      $$(".chip").forEach((c) => c.setAttribute("aria-pressed", "false"));
      chip.setAttribute("aria-pressed", "true");
      note.textContent = chips[chip.dataset.chip];
    });
  });
}

function initLoop() {
  const buttons = $$(".loop button");
  buttons.forEach((btn, i) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.removeAttribute("aria-current"));
      btn.setAttribute("aria-current", "step");
      if (i === buttons.length - 1) {
        toast("The bug isn't fixed until the customer who reported it hears back.");
      }
    });
  });
}

function initBeliefs() {
  const list = $("#beliefs");
  beliefs.forEach(([title, text], i) => {
    const btn = document.createElement("button");
    btn.className = "belief";
    btn.type = "button";
    btn.setAttribute("aria-expanded", i === 0 ? "true" : "false");
    btn.innerHTML = "<strong>" + title + "</strong><p>" + text + "</p>";
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", open ? "false" : "true");
    });
    list.appendChild(btn);
  });
}

function initKeepsakes() {
  $$(".keepsake").forEach((btn) => {
    btn.addEventListener("click", () => toast(keepsakes[btn.dataset.keep]));
  });
}

function initPhotos() {
  bindPhotoButtons(document);
  const box = $("#lightbox");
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

function initClock() {
  renderClock();
  setInterval(renderClock, 30000);
  $$("[data-clock]").forEach((el) => {
    el.addEventListener("click", () => {
      setNight(true);
      toast("tasksmind started at 2 AM, in a Google Doc in Lincoln.");
    });
  });
}

function initNight() {
  const saved = localStorage.getItem("vp-night");
  if (saved === "1") setNight(true);
  else if (saved === "0") setNight(false);
  else {
    const hour = sfParts().hour;
    setNight(hour >= 21 || hour < 5);
  }
  $("#night-btn").addEventListener("click", () => {
    setNight(!document.body.classList.contains("night"));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initCover();
  initNav();
  initPlaces();
  initChips();
  initLoop();
  initBeliefs();
  initKeepsakes();
  initPhotos();
  initNight();
  initClock();
});
