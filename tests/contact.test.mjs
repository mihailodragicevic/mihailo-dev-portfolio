import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { onRequestPost } from "../functions/api/contact.ts";
import { onRequest as home } from "../functions/index.ts";

const good = { name: "Ana", email: "ana@primer.rs", message: "Treba mi sajt za salon.", color: "mint", elapsed: 9000, website: "" };
let mails, store, resendStatus;

beforeEach(() => {
  mails = [];
  store = new Map();
  resendStatus = 200;
  globalThis.caches = {
    default: {
      match: async (key) => (store.has(key) ? new Response(store.get(key)) : undefined),
      put: async (key, response) => void store.set(key, await response.text()),
    },
  };
  globalThis.fetch = async (url, init) => {
    mails.push({ url, auth: init.headers.Authorization, ...JSON.parse(init.body) });
    return new Response("{}", { status: resendStatus });
  };
  console.error = () => {};
});

const post = (body, { origin = "https://mihailodev.com", env = { RESEND_API_KEY: "kljuc" }, type = "application/json" } = {}) =>
  onRequestPost({
    env,
    request: new Request("https://mihailodev.com/api/contact", {
      method: "POST",
      headers: { Origin: origin, "Content-Type": type, "CF-Connecting-IP": "1.2.3.4" },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  });

test("ispravna poruka ide na mejl, sa adresom za odgovor", async () => {
  const response = await post(good);
  assert.equal(response.status, 200);
  assert.equal(mails.length, 1);
  assert.equal(mails[0].reply_to, good.email);
  assert.deepEqual(mails[0].to, ["contact@mihailodev.com"]);
  assert.match(mails[0].text, /Boja projekta: mint/);
});

test("ako Resend odbije mejl, posetilac dobija grešku", async () => {
  resendStatus = 422;
  assert.equal((await post(good)).status, 502);
});

test("bez ključa nema lažne potvrde", async () => {
  assert.equal((await post(good, { env: {} })).status, 503);
  assert.equal(mails.length, 0);
});

test("loša polja se vraćaju po imenu", async () => {
  const response = await post({ ...good, email: "ana@", message: "Ćao" });
  assert.equal(response.status, 400);
  assert.deepEqual((await response.json()).fields, ["email", "message"]);
});

test("prelom reda u imenu ne ulazi u naslov mejla", async () => {
  await post({ ...good, name: "Ana\r\nBcc: neko@primer.rs" });
  assert.doesNotMatch(mails[0].subject, /[\r\n]/);
});

test("botovi: skriveno polje i prebrzo slanje ne šalju mejl", async () => {
  assert.equal((await post({ ...good, website: "http://spam" })).status, 200);
  assert.equal((await post({ ...good, elapsed: 300 })).status, 200);
  assert.equal((await post({ ...good, elapsed: undefined })).status, 200);
  assert.equal(mails.length, 0);
});

test("tuđ sajt, pogrešan tip, prevelika i neispravna poruka su odbijeni", async () => {
  assert.equal((await post(good, { origin: "https://drugi.rs" })).status, 403);
  assert.equal((await post(good, { type: "text/plain" })).status, 415);
  assert.equal((await post({ ...good, message: "a".repeat(30000) })).status, 413);
  assert.equal((await post("{nije json")).status, 400);
  assert.equal((await post("[]")).status, 400);
});

test("šesta poruka za deset minuta je zaustavljena", async () => {
  for (let i = 0; i < 5; i++) assert.equal((await post(good)).status, 200);
  assert.equal((await post(good)).status, 429);
  assert.equal(mails.length, 5);
});

test("početna adresa bira jezik", async () => {
  const go = async (language) =>
    new URL((await home({ request: new Request("https://mihailodev.com/?a=1", { headers: language ? { "Accept-Language": language } : {} }) })).headers.get("Location"));
  assert.equal((await go("sr-RS,sr;q=0.9")).pathname, "/sr");
  assert.equal((await go("hr")).pathname, "/sr");
  assert.equal((await go("en-US,en;q=0.9")).pathname, "/en");
  assert.equal((await go("")).pathname, "/sr");
  assert.equal((await go("de")).search, "?a=1");
});
