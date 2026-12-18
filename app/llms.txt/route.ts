import { dictionaries } from "@/content/dictionary";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

export const dynamic = "force-static";

/** Kratak, čist pregled sajta za AI asistente. Pravi se iz istih podataka kao i strane. */
export function GET() {
  const { en, sr } = dictionaries;
  const body = [
    `# ${site.person} (${site.brand})`,
    `> ${en.meta.description}`,
    `${en.about.bio}`,
    `## Services`,
    ...en.services.items.map((item) => `- ${item.name}: ${item.text}`),
    `- AI: ${en.ai.lead} ${en.ai.search}`,
    `## Projects`,
    ...projects.map((p) => `- ${p.url ? `[${p.name}](${p.url})` : p.name} (${p.year}, ${p.kind.en}): ${p.lead.en}`),
    `## Contact`,
    `- Email: ${site.email}`,
    `- WhatsApp / phone: ${site.phone}`,
    `- Location: ${site.town}, Serbia. Works remotely. Languages: Serbian, English.`,
    ...site.social.map((s) => `- ${s.name}: ${s.url}`),
    `## Pages`,
    `- [Srpski](${site.url}/sr): ${sr.meta.description}`,
    `- [English](${site.url}/en): ${en.meta.description}`,
  ];
  return new Response(body.join("\n\n").replace(/\n\n- /g, "\n- ") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
