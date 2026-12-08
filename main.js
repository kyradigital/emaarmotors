const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const BRANDS = [["Toyota","toyota"],["Nissan","nissan"],["Mazda","mazda"],["Volkswagen","volkswagen"],["Daihatsu","assets/brands/daihatsu.svg"],["Subaru","subaru"],["Mercedes","mercedes"],["BMW","bmw"],["Audi","audi"],["Land Rover","landrover"],["Porsche","porsche"],["Volvo","volvo"]];
const ICON = {
  whatsapp: '<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>',
  instagram: '<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"/></svg>',
  tiktok: '<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>',
  engine: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 9h2l2-2h5l2 3h2v7h-2l-2 2H9l-2-2H5V9z"/><path d="M13 7V4M10 4h6M2 10v6M2 13h3M22 11v5"/></svg>',
  fuel: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M2 21h14M7 7h4v4H7z"/><path d="M14 12h2a2 2 0 0 1 2 2v3a1.5 1.5 0 0 0 3 0V9l-3-3"/></svg>',
  gearbox: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="5" cy="5" r="2"/><circle cx="12" cy="5" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="12" cy="19" r="2"/><path d="M5 7v10M12 7v10M19 7v5H5"/></svg>',
  mileage: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 18a9 9 0 1 1 15 0"/><path d="M12 14l4-5"/><circle cx="12" cy="14" r="1.2"/></svg>',
  colour: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11z"/></svg>'
};
const KEYS = ["make","model","year","colour","engine"];
const form = $("#finder"), grid = $("#grid"), dlg = $("#car");
const state = {};
const photo = (c, n) => `assets/cars/${c.id}/${String(n).padStart(2,"0")}.jpg`;
const name = c => [c.year, c.make, c.model].filter(Boolean).join(" ");
const opts = (c, k) => c[k] ? String(c[k]).split(" / ") : [];
const price = c => c.sold ? "Sold" : c.price ? "KES " + c.price.toLocaleString("en-KE") : "Ask for price";
const specs = c => [c.colour, c.engine, c.fuel, c.gearbox, c.mileage && c.mileage.toLocaleString("en-KE") + " km"].filter(Boolean);
const specIcons = c => ["engine", "fuel", "gearbox", "mileage"].map(k => `<span title="${k}">${ICON[k]}${esc(!c[k] ? "N/A" : k === "mileage" ? c[k].toLocaleString("en-KE") + " km" : c[k] === "Automatic" ? "Auto" : c[k])}</span>`).join("");
const askCar = c => enquire(c.sold ? `Hi Emaar Motors, I saw the ${name(c)} is sold. Do you have something similar?` : `Hi Emaar Motors, is the ${name(c)} available?`);
const enquire = t => SITE.whatsapp ? `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(t)}` : "#contact";

function fillSelects() {
  KEYS.forEach(k => {
    const sel = form.elements[k], any = sel.options[0];
    const pool = k === "model" && state.make ? CARS.filter(c => c.make === state.make) : CARS;
    const vals = [...new Set(pool.flatMap(c => opts(c, k)))].sort();
    if (k === "year") vals.reverse();
    sel.replaceChildren(any, ...vals.map(v => new Option(v, v)));
    if (state[k] && !vals.includes(state[k])) {
      if (k === "make") sel.add(new Option(state[k], state[k])); else state[k] = "";
    }
    sel.value = state[k] || "";
    sel.closest("label").hidden = !vals.length;
  });
}

function render() {
  fillSelects();
  const list = CARS.filter(c => KEYS.every(k => !state[k] || opts(c, k).includes(state[k])));
  // Cars with no price or mileage yet go last
  const by = { low: c => c.price || Infinity, high: c => -c.price, year: c => -c.year, km: c => c.mileage || Infinity }[$("#sort").value];
  if (by) list.sort((a, b) => (by(a) < by(b) ? -1 : by(a) > by(b) ? 1 : 0));
  list.sort((a, b) => a.sold - b.sold); // sold cars last
  $("#count").textContent = `${list.length} ${list.length === 1 ? "car" : "cars"}`;
  $("#clear").hidden = !KEYS.some(k => state[k]);
  $("#sort").hidden = CARS.length < 2;
  
  grid.innerHTML = list.map(c => `<article class="card${c.sold ? " sold" : ""}">${c.sold ? `<i class="tag">SOLD</i>` : ""}<button class="open" data-id="${esc(c.id)}"><img src="${esc(photo(c,1))}" alt="" loading="lazy"><span class="info"><b>${esc(name(c))}</b><span class="specs">${specIcons(c)}</span><span class="price">${price(c)}</span></span></button></article>`).join("")
    || `<p class="empty">No cars match that search right now. Clear the filters to see everything in stock.</p>`;
  document.querySelectorAll("#brands button").forEach(b => b.setAttribute("aria-pressed", b.dataset.make === state.make));
}

let car, shot;
function show(n) {
  shot = (n - 1 + car.photos) % car.photos + 1;
  const im = dlg.querySelector(".stage img");
  im.src = photo(car, shot);
  im.alt = `${name(car)}, photo ${shot} of ${car.photos}`;
  dlg.querySelectorAll(".thumbs button").forEach((b, i) => {
    b.setAttribute("aria-current", i + 1 === shot);
    if (i + 1 === shot) b.parentNode.scrollLeft = b.offsetLeft - b.parentNode.clientWidth / 2 + 50;
  });
}
function openCar(id) {
  car = CARS.find(c => c.id === id);
  if (!car) return;
  const nums = Array.from({ length: car.photos }, (_, i) => i + 1);
  const wa = SITE.whatsapp ? ' target="_blank" rel="noopener"' : "";
  dlg.innerHTML = `<div class="stage${car.widePhotos ? " wide" : ""}"><img alt=""><button class="prev" aria-label="Previous photo">‹</button><button class="next" aria-label="Next photo">›</button><button class="close" aria-label="Close">×</button></div>
  <div class="thumbs">${nums.map(n => `<button data-n="${n}" aria-label="Photo ${n}"><img src="${esc(photo(car,n))}" alt="" loading="lazy"></button>`).join("")}</div>
  <div class="detail"><div><h2 id="car-title">${esc(name(car))}</h2><p class="price">${price(car)}</p></div>
  <a class="btn" data-ask href="${askCar(car)}"${wa}>${ICON.whatsapp}${car.sold ? "Ask for a similar car" : "Enquire about this car"}</a>
  <ul>${[...specs(car), ...car.features].map(f => `<li>${esc(f)}</li>`).join("")}</ul></div>`;
  dlg.showModal();
  dlg.scrollTop = 0;
  show(1);
}

$("#brands").innerHTML = BRANDS.map(([n, i]) => `<button type="button" data-make="${n}"><img src="${i.includes("/") ? i : `https://cdn.jsdelivr.net/npm/simple-icons@13/icons/${i}.svg`}" alt="" width="38" height="38">${n}</button>`).join("");
$("#brands").onclick = e => {
  const b = e.target.closest("button"); if (!b) return;
  state.make = state.make === b.dataset.make ? "" : b.dataset.make;
  render(); $("#inventory").scrollIntoView();
};
form.onchange = e => { state[e.target.name] = e.target.value; render(); };
form.onsubmit = e => { e.preventDefault(); $("#inventory").scrollIntoView(); };
$("#sort").onchange = render;
$("#clear").onclick = () => { KEYS.forEach(k => state[k] = ""); render(); };
grid.onclick = e => { const b = e.target.closest(".open"); if (b) openCar(b.dataset.id); };
dlg.onclick = e => {
  const t = e.target.closest("button,a");
  if (e.target === dlg || t?.matches(".close,[data-ask]")) dlg.close();
  else if (t?.matches(".prev")) show(shot - 1);
  else if (t?.matches(".next")) show(shot + 1);
  else if (t?.dataset.n) show(+t.dataset.n);
};
dlg.onkeydown = e => { if (e.key === "ArrowLeft") show(shot - 1); if (e.key === "ArrowRight") show(shot + 1); };

const nav = $(".nav"), menu = $(".menu");
const toggle = o => { nav.classList.toggle("show", o); menu.setAttribute("aria-expanded", o); };
menu.onclick = () => toggle(!nav.classList.contains("show"));
nav.querySelector("nav").onclick = e => { if (e.target.closest("a")) toggle(false); };
if (SITE.whatsapp) $("[data-enquire]").href = enquire("Hi Emaar Motors, I'd like to enquire about your cars.");

const rows = [
  ["WhatsApp", SITE.whatsapp && "Chat with us", enquire("Hi Emaar Motors")],
  ["Call", SITE.phone, "tel:" + SITE.phone.replace(/[^\d+]/g, "")],
  ["Location", SITE.location, SITE.mapLink],
  ["Hours", SITE.hours, ""],
  ["Instagram", SITE.instagram && "@" + SITE.instagram, "https://www.instagram.com/" + SITE.instagram],
  ["TikTok", SITE.tiktok && "@" + SITE.tiktok, "https://www.tiktok.com/@" + SITE.tiktok]
];
$("#rows").innerHTML = rows.filter(r => r[1]).map(([l, v, h]) => v && h ? `<a href="${esc(h)}"${h.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}><span>${ICON[l.toLowerCase()] || ""}${l}</span><strong>${esc(v)}</strong></a>` : `<div><span>${l}</span><strong>${esc(v)}</strong></div>`).join("");
const social = [["instagram", "Instagram", rows[4][2]], ["tiktok", "TikTok", rows[5][2]]].map(([i, l, h]) => `<a href="${h}" target="_blank" rel="noopener" aria-label="${l}">${ICON[i]}</a>`).join("");
document.querySelectorAll(".social").forEach(s => s.innerHTML = social);
$(".float").href = enquire("Hi Emaar Motors, I'd like to enquire about your cars.");
$(".float").innerHTML = ICON.whatsapp;
$("#yr").textContent = new Date().getFullYear();
render();
