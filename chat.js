/* Chat window. Asks the AI at /api/chat; if that can't be reached, basicAnswer() replies from cars.js. */
(() => {
  const box = $("#chat"), btn = $(".chat-btn"), log = box.querySelector(".log"), f = box.querySelector("form");
  const msgs = [];
  let busy = false;

  function add(who, text, ids = [], wa = false) {
    const d = document.createElement("div");
    d.className = "msg " + who;
    d.innerHTML = `<p>${esc(text)}</p>` + ids.map(id => CARS.find(c => c.id === id)).filter(Boolean).map(c =>
      `<button type="button" class="pick" data-id="${esc(c.id)}"><img src="${esc(photo(c, 1))}" alt=""><span><b>${esc(name(c))}</b>${price(c)}</span></button>`).join("")
      + (wa ? `<a class="btn" href="${enquire(ids.length === 1 ? `Hi Emaar Motors, I'd like to ask about the ${name(CARS.find(c => c.id === ids[0]))}.` : "Hi Emaar Motors, I have a question about your cars.")}" target="_blank" rel="noopener">${ICON.whatsapp}WhatsApp the team</a>` : "");
    log.append(d);
    log.scrollTop = who === "me" ? log.scrollHeight : d.offsetTop - 60;
    return d;
  }

  function basicAnswer(q) {
    const t = " " + q.toLowerCase().replace(/[^a-z0-9.]+/g, " ") + " ", has = r => r.test(t);
    const live = CARS.filter(c => !c.sold), ids = l => l.slice(0, 3).map(c => c.id);
    const list = l => l.map(name).join(", ");
    const named = live.filter(c => c.model.toLowerCase().replace(/[^a-z0-9]+/g, " ").split(" ").some(w => w.length > 2 && !["hybrid", "power", "land"].includes(w) && t.includes(" " + w + " ")) || (c.model === "CX-5" && has(/ cx ?5 /)));
    const tests = [];
    const makes = [...new Set(live.map(c => c.make))].filter(m => t.includes(" " + m.toLowerCase() + " ") || (m === "Volkswagen" && has(/ vw /)));
    if (makes.length) tests.push(c => makes.includes(c.make));
    const cols = ["black", "white", "red", "silver", "grey"].filter(x => t.includes(" " + x + " "));
    if (cols.length) tests.push(c => cols.some(x => c.colour.toLowerCase().includes(x)));
    if (has(/ hybrids? /)) tests.push(c => c.fuel === "Hybrid");
    if (has(/ diesel /)) tests.push(c => c.fuel === "Diesel");
    if (has(/ (suvs?|4x4|off ?road) /)) tests.push(c => /SUV/.test(c.type));
    if (has(/ (sedans?|saloons?) /)) tests.push(c => c.type === "Sedan");
    if (has(/ (small|compact|hatchbacks?|ndogo) /)) tests.push(c => /Small|Hatch/.test(c.type));
    if (has(/ automatic /)) tests.push(c => c.gearbox === "Automatic");
    const hit = named.length ? named : tests.length ? live.filter(c => tests.every(x => x(c))) : [];

    const gone = CARS.find(c => c.sold && (c.model === "CX-5" ? has(/ cx ?5 /) : t.includes(" " + (c.model.match(/Nismo|Arteon|Axio/) || [c.model])[0].toLowerCase() + " ")));
    if (gone) return [`Sorry, the ${name(gone)} is sold. The team can help you find something similar.`, ids(live.filter(c => c.type === gone.type)), true];
    if (has(/ (where|location|located|address|directions|wapi|map) /)) return [`We're at ${SITE.location}.`];
    if (has(/ (hours|open|close|closing|opening) /)) return [SITE.hours ? `We're open ${SITE.hours}.` : "Please check today's opening hours with the team.", [], true];
    if (has(/ (finance|financing|loan|bank|hire|instal\w*|deposit|payment|pay|lipa|mkopo) /)) return ["You can pay cash, use bank finance, or buy on hire purchase and pay in instalments. The team will give you the exact terms.", ids(hit), true];
    if (has(/ (price|prices|cost|much|bei|ngapi|cheap\w*|budget) /)) {
      const priced = hit.filter(c => c.price);
      return [priced.length ? priced.map(c => `${name(c)}: ${price(c)}`).join(". ") + "." : "The team will give you the price on WhatsApp.", ids(hit), true];
    }
    if (has(/ (call|phone|contact|whatsapp|number|test drive|viewing|human|person) /)) return [`Call or WhatsApp the team on ${SITE.phone}.`, ids(hit), true];
    if (hit.length === 1) {
      const c = hit[0];
      return [`Yes, the ${name(c)} is listed. ${[...specs(c), ...c.features].join(", ")}.`, [c.id], true];
    }
    if (hit.length) return [`We have ${hit.length} that match: ${list(hit)}.`, ids(hit)];
    if (tests.length) return ["Nothing listed matches that right now. The team may be able to help you find one.", [], true];
    if (has(/ (cars?|stock|available|sell|inventory|have|magari|gari) /)) return [`We have ${live.length} cars listed: ${list(live)}.`, ids(live)];
    if (has(/ (hi|hello|hey|habari|mambo|sasa|niaje|jambo) /)) return ["Hello! What kind of car are you looking for?"];
    return ["I'm not sure about that one. The team can help you on WhatsApp.", [], true];
  }

  async function ask(q) {
    if (busy || !(q = q.trim())) return;
    busy = true;
    log.querySelector(".starters")?.remove();
    add("me", q);
    msgs.push({ role: "user", content: q });
    const wait = add("bot", "Typing…");
    let a;
    try {
      const r = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: msgs.slice(-11) }), signal: AbortSignal.timeout(30000) });
      if (!r.ok) throw 0;
      const j = await r.json();
      a = [j.reply, j.cars, j.whatsapp];
    } catch { a = basicAnswer(q); }
    wait.remove();
    add("bot", ...a);
    msgs.push({ role: "assistant", content: a[0] });
    busy = false;
  }

  function open(o) {
    box.hidden = !o;
    btn.setAttribute("aria-expanded", o);
    document.body.classList.toggle("chatting", o);
    if (o && !log.children.length) {
      add("bot", "Hi, welcome to Emaar Motors. What kind of car are you looking for?");
      log.insertAdjacentHTML("beforeend", `<div class="starters">${["What cars do you have?", "Show me SUVs", "Can I pay in instalments?"].map(s => `<button type="button">${s}</button>`).join("")}</div>`);
    }
    if (!o) btn.focus(); else if (matchMedia("(hover:hover)").matches) f.q.focus();
  }
  btn.onclick = () => open(box.hidden);
  box.querySelector(".chat-close").onclick = () => open(false);
  box.onkeydown = e => { if (e.key === "Escape") open(false); };
  f.onsubmit = e => { e.preventDefault(); if (busy) return; ask(f.q.value); f.q.value = ""; };
  log.onclick = e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.id) openCar(b.dataset.id); else ask(b.textContent);
  };
})();
