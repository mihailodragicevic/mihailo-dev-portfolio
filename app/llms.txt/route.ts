import { t } from "@/content/dictionary";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

export const dynamic = "force-static";

/** Kratak, čist pregled sajta u obliku teksta. Pravi se iz istih podataka kao i strana. */
export function GET() {
  const body = [
    `# ${site.person} (${site.brand})`,
    `> ${t.meta.description}`,
    `${t.about.bio}`,
    `## Services`,
    ...t.services.items.map((item) => `- ${item.name}: ${item.text}`),
    `## Projects`,
    ...projects.map((p) => `- ${p.url ? `[${p.name}](${new URL(p.url, site.url)})` : p.name} (${p.year}, ${p.kind}): ${p.lead}`),
    `## Contact`,
    `- Email: ${site.email}`,
    `- WhatsApp / phone: ${site.phone}`,
    `- Location: ${site.town}, Serbia. Works remotely. Languages: English, Serbian.`,
    ...site.social.map((s) => `- ${s.name}: ${s.url}`),
    `## Pages`,
    `- [Home](${site.url}/): ${t.meta.description}`,
  ];
  return new Response(body.join("\n\n").replace(/\n\n- /g, "\n- ") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
