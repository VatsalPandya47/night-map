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
      ["images/mumbai-flight.jpg", "At SFO, flying home to surprise my parents."],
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
      "Freshman year I failed classes and was put on academic probation. I turned it around. From freshman through junior year I worked at Chick-fil-A in Lincoln to pay bills, and I landed 5 internships before graduating.",
      "My parents watched the graduation live from India."
    ],
    photos: [
      ["images/lincoln-suitcases.jpg", "Landing in America, with the bags."],
      ["images/lincoln-chickfila.jpg", "A shift at Chick-fil-A in Lincoln."],
      ["images/lincoln-ameritas.jpg", "First day at Ameritas."],
      ["images/lincoln-late.jpg", "A late night of building."],
      ["images/lincoln-diploma.jpg", "Graduation day, with the diploma."],
      ["images/lincoln-kiewit.jpg", "Outside Kiewit Hall."],
      ["images/lincoln-portrait.jpg", "Graduation stole, in front of Kiewit Hall."],
      ["images/lincoln-grad-stage.jpg", "Walking at graduation."],
      ["images/lincoln-friends.jpg", "After the ceremony."]
    ]
  },
  sf: {
    title: "San Francisco",
    body: [
      "In May 2026 I drove about 1,600 miles from Nebraska to San Francisco.",
      "I came to the US with no network. I live here now, and this is where the days happen.",
      "On weekends I drive the coast, walk in the morning, and keep the city close."
    ],
    photos: [
      ["images/sf-bridge.jpg", "The Golden Gate."],
      ["images/sf-coast.jpg", "On the coast."],
      ["images/sf-pacifica.jpg", "Pacifica, on a Saturday drive."],
      ["images/sf-downtown.jpg", "Downtown San Francisco."],
      ["images/sf-street.jpg", "A streetcar on Market Street."],
      ["images/sf-hill.jpg", "A San Francisco hill, looking down the street."],
      ["images/sf-walk.jpg", "A Sunday morning walk."],
      ["images/sf-rain.jpg", "Driving in San Francisco rain, back from Mumbai."]
    ]
  }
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
  el.hidden = false;
  el.textContent = message;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => { el.hidden = true; }, 2800);
}

function renderClock() {
  const label = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Los_Angeles",
    hour: "numeric",
    minute: "2-digit",
    hour12: true
  }).format(new Date());
  $$("[data-clock]").forEach((el) => { el.textContent = label + " PT"; });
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
  $$(".city").forEach((btn) => btn.setAttribute("aria-selected", btn.dataset.place === id ? "true" : "false"));
  $("#story").innerHTML = "<h3>" + place.title + "</h3>" + place.body.map((p) => "<p>" + p + "</p>").join("");
  const gallery = $("#place-gallery");
  gallery.innerHTML = place.photos.map(([src, cap]) => {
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
  if (sessionStorage.getItem("vp-open") === "1") {
    $("#cover").hidden = true;
    $("#site").hidden = false;
  }
  $("#open-map").addEventListener("click", openSite);
  $("#open-me").addEventListener("click", openSite);
}

function initPlaces() {
  $$(".city").forEach((btn) => btn.addEventListener("click", () => showPlace(btn.dataset.place)));
  showPlace("sf");
}

function initKeepsakes() {
  $$("[data-keep]").forEach((btn) => {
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

document.addEventListener("DOMContentLoaded", () => {
  initCover();
  initPlaces();
  initKeepsakes();
  initPhotos();
  renderClock();
  setInterval(renderClock, 30000);
});
