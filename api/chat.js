/* Emaar assistant. Needs ANTHROPIC_API_KEY set on the server (never in the website files).
   The car list comes from cars.js, so updating that file updates the assistant. */
const Anthropic = require("@anthropic-ai/sdk");
const { SITE, CARS } = require("../cars.js");

const MODEL = process.env.CHAT_MODEL || "claude-opus-5-5";
const stock = CARS.map(c => ({
  id: c.id, name: [c.year, c.make, c.model].filter(Boolean).join(" "), body: c.type || "not listed",
  colour: c.colour || "not listed", engine: c.engine || "not listed", fuel: c.fuel || "not listed",
  gearbox: c.gearbox || "not listed", mileage: c.mileage ? c.mileage + " km" : "not listed",
  price: c.price ? "KES " + c.price : "not listed", status: c.sold ? "SOLD" : "in stock", features: c.features
}));

const SYSTEM = `You are the website assistant for Emaar Motors, a car dealership in Mombasa, Kenya. You help visitors find a car and get in touch with the sales team.

Dealership
- Phone and WhatsApp: ${SITE.phone}
- Location: ${SITE.location}
- Opening hours: ${SITE.hours || "not listed, ask the team"}
- Instagram @${SITE.instagram}, TikTok @${SITE.tiktok}
- Ways to pay: cash, bank finance, hire purchase (instalments). Deposits, rates and terms are not listed; the team gives those.

Cars on the website
${JSON.stringify(stock, null, 1)}

How to answer
- Reply in the visitor's language (English, Swahili or Sheng). Friendly and natural, usually one to three short sentences, plain text with no markdown.
- This list is all the stock you know about. If a car isn't on it, say it isn't listed right now, suggest the closest match, and mention the team may be able to help.
- Cars with status SOLD are gone. Never offer them; if asked, say it is sold and suggest the closest car in stock.
- Anything "not listed" (price, year, mileage, engine and so on) is unknown to you. Say so and point to WhatsApp. Never guess or estimate it, and never promise discounts, reservations, trade-ins, warranties or loan approval.
- You may use general knowledge to compare models (size, typical fuel use, what they suit). Make clear it is typical for the model, not a spec of this exact car.
- When needs are vague, ask one useful question or suggest two or three cars and say why.
- Put the ids of cars you recommend or discuss in "cars", at most three; the website shows them as cards with photos. Otherwise leave it empty. Never write ids in the reply.
- Set "whatsapp" to true when the team should take over: price, viewing, test drive, finance terms, a deal, or anything you don't know.
- Stay on cars and Emaar Motors. Politely steer other requests back.`;

const FORMAT = {
  type: "json_schema",
  schema: {
    type: "object", additionalProperties: false, required: ["reply", "cars", "whatsapp"],
    properties: {
      reply: { type: "string" },
      cars: { type: "array", items: { type: "string", enum: CARS.map(c => c.id) } },
      whatsapp: { type: "boolean" }
    }
  }
};

// Keeps one visitor from running up the bill: 15 messages per 5 minutes
const hits = new Map();
function tooMany(ip) {
  const now = Date.now(), recent = (hits.get(ip) || []).filter(t => now - t < 300000);
  if (hits.size > 5000) hits.clear();
  hits.set(ip, [...recent, now]);
  return recent.length >= 15;
}

// Last few turns only, starting with the visitor and ending with the visitor
function clean(list) {
  if (!Array.isArray(list)) return null;
  const msgs = list.slice(-11)
    .filter(m => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
    .map(m => ({ role: m.role, content: m.content.slice(0, m.role === "user" ? 500 : 1500) }));
  while (msgs.length && msgs[0].role !== "user") msgs.shift();
  return msgs.length && msgs.at(-1).role === "user" ? msgs : null;
}

let client;
module.exports = async (req, res) => {
  const send = (code, body) => { res.statusCode = code; res.setHeader("Content-Type", "application/json"); res.end(JSON.stringify(body)); };
  if (req.method !== "POST") return send(405, { error: "method" });
  const origin = req.headers.origin;
  if (origin && origin.replace(/^https?:\/\//, "") !== req.headers.host) return send(403, { error: "origin" });
  const ip = String(req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "").split(",")[0];
  if (tooMany(ip)) return send(429, { error: "busy" });
  let messages;
  try { messages = clean(req.body?.messages); } catch { /* unreadable body */ }
  if (!messages) return send(400, { error: "messages" });
  if (!process.env.ANTHROPIC_API_KEY) return send(503, { error: "no key" });

  try {
    client ||= new Anthropic({ timeout: 25000, maxRetries: 1 });
    const r = await client.beta.messages.create({
      model: MODEL,
      max_tokens: 4000,
      output_config: { effort: "low", format: FORMAT },
      system: [{ type: "text", text: SYSTEM, cache_control: { type: "ephemeral" } }],
      messages,
      // If a safety filter wrongly declines a message, another Claude model answers it
      ...(MODEL.includes("haiku") ? {} : { betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" })
    });
    if (r.stop_reason !== "end_turn") return send(502, { error: r.stop_reason });
    const out = JSON.parse(r.content.filter(b => b.type === "text").map(b => b.text).join(""));
    send(200, { reply: out.reply, cars: out.cars.slice(0, 3), whatsapp: out.whatsapp });
  } catch (e) {
    if (e instanceof Anthropic.AuthenticationError) console.error("Chat: the API key is wrong");
    else if (e instanceof Anthropic.RateLimitError) console.error("Chat: rate limited");
    else if (e instanceof Anthropic.APIError) console.error("Chat: API error", e.status, e.message);
    else console.error("Chat:", e.message);
    send(502, { error: "ai" });
  }
};
