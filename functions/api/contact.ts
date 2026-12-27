import { readContact } from "../../lib/contact.ts";

/** Nazivi izbora iz forme, za mejl koji stiže Mihailu. */
const SERVICE_NAMES: Record<string, string> = {
  website: "sajt", shop: "online prodavnica", webapp: "web aplikacija", mobile: "mobilna aplikacija", redesign: "redizajn",
};
const BUDGET_NAMES: Record<string, string> = {
  small: "250–600 €", medium: "600–1.200 €", large: "preko 1.200 €", unsure: "još ne zna",
};

interface Env {
  /** Tajna, unosi se u Cloudflare podešavanjima. Nikad u kod. */
  RESEND_API_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
}

const MAX_BODY = 20_000;
const MAX_PER_WINDOW = 5;
const WINDOW_SECONDS = 600;
/** Čovek ne popuni tri polja za manje od ovoga. */
const MIN_FILL_MS = 2500;

const reply = (body: object, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

/** Najviše pet poruka na deset minuta sa jedne adrese (po Cloudflare lokaciji). */
async function tooMany(ip: string): Promise<boolean> {
  const cache = (caches as unknown as { default: Cache }).default;
  const key = `https://limit.internal/contact/${encodeURIComponent(ip)}`;
  const hit = await cache.match(key);
  const count = hit ? Number(await hit.text()) || 0 : 0;
  if (count >= MAX_PER_WINDOW) return true;
  await cache.put(
    key,
    new Response(String(count + 1), { headers: { "Cache-Control": `max-age=${WINDOW_SECONDS}` } }),
  );
  return false;
}

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const origin = request.headers.get("Origin");
  if (!origin || origin !== new URL(request.url).origin) return reply({ error: "origin" }, 403);
  if (!request.headers.get("Content-Type")?.includes("application/json")) return reply({ error: "type" }, 415);

  const raw = await request.text();
  if (raw.length > MAX_BODY) return reply({ error: "size" }, 413);

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("shape");
    body = parsed as Record<string, unknown>;
  } catch {
    return reply({ error: "json" }, 400);
  }

  // Zamka za botove: skriveno polje ili prebrzo popunjena forma. Bot dobija
  // isti odgovor kao i čovek, da ne bi znao da je prepoznat.
  const elapsed = Number(body.elapsed);
  if (body.website || !Number.isFinite(elapsed) || elapsed < MIN_FILL_MS) return reply({ ok: true });

  const { data, errors } = readContact(body);
  if (errors.length) return reply({ error: "fields", fields: errors }, 400);

  if (await tooMany(request.headers.get("CF-Connecting-IP") ?? "?")) return reply({ error: "limit" }, 429);

  if (!env.RESEND_API_KEY) {
    console.error("RESEND_API_KEY nije podešen, poruka nije poslata.");
    return reply({ error: "send" }, 503);
  }

  const sent = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: env.CONTACT_FROM_EMAIL || "MihailoDev sajt <sajt@mihailodev.com>",
      to: [env.CONTACT_TO_EMAIL || "contact@mihailodev.com"],
      reply_to: data.email,
      subject: `Nova poruka sa sajta: ${data.name}`,
      text:
        `Ime: ${data.name}\nEmail: ${data.email}\n` +
        `Šta treba: ${data.services.map((s) => SERVICE_NAMES[s]).join(", ") || "nije izabrano"}\n` +
        `Budžet: ${BUDGET_NAMES[data.budget] || "nije izabran"}\n` +
        `Boja projekta: ${data.color || "nije izabrana"}\n\n${data.message}\n`,
    }),
  }).catch((error: unknown) => {
    console.error("Resend nije dostupan:", error);
    return null;
  });

  // Posetilac vidi „poslato” samo ako je mejl stvarno primljen na slanje.
  if (!sent?.ok) {
    if (sent) console.error("Resend greška:", sent.status, await sent.text());
    return reply({ error: "send" }, 502);
  }
  return reply({ ok: true });
};
