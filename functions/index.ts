const SERBIAN = new Set(["sr", "hr", "bs", "cnr", "sh"]);

/** „/” vodi na jezik pregledača. Bez podatka o jeziku ide srpski. */
export const onRequest: PagesFunction = ({ request }) => {
  if (request.method !== "GET" && request.method !== "HEAD") return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
  const first = request.headers.get("Accept-Language")?.split(",")[0]?.split("-")[0]?.trim().toLowerCase();
  const locale = !first || first === "*" || SERBIAN.has(first) ? "sr" : "en";
  const url = new URL(request.url);
  url.pathname = `/${locale}`;
  return new Response(null, {
    status: 302,
    headers: { Location: url.toString(), Vary: "Accept-Language", "Cache-Control": "no-store" },
  });
};
