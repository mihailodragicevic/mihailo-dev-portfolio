import { notFound } from "next/navigation";
import { AiDemo } from "@/components/AiDemo";
import { AiSlot } from "@/components/AiSlot";
import { Arrow } from "@/components/Arrow";
import { Contact } from "@/components/Contact";
import { Motion } from "@/components/Motion";
import { Nav } from "@/components/Nav";
import { Pic } from "@/components/Pic";
import { Project, tone } from "@/components/Project";
import { dictionaries } from "@/content/dictionary";
import { homeProjects } from "@/content/projects";
import { isLocale, site } from "@/content/site";
import { jsonLd } from "@/lib/jsonld";

const PAPER = { "data-bg": "#E3E5E6", "data-fg": "#0E1012" };

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = dictionaries[locale];
  const [firstName, lastName] = site.person.split(" ");

  return (
    <div className="pg">
      <a className="skip" href="#projekti">{t.skip}</a>
      <Nav locale={locale} t={t.nav} />

      <main>
        <section id="top" className="hero sec c-paper" {...PAPER}>
          <Pic
            name="mihailo" widths={[520, 800, 1231]} width={1231} height={1200} priority
            className="hero-img" alt={t.hero.photo}
            sizes="(max-width: 640px) 550px, (max-width: 1120px) 575px, 725px"
          />
          <h1 className="hero-name disp">
            <span data-hero-a>{firstName}</span> <span data-hero-b>{lastName}</span>
            <span className="sro">, {t.role}</span>
          </h1>
          <div className="hero-l">
            <p className="lead">{t.hero.lead}</p>
            <div className="hero-cta">
              <a className="btn" href="#projekti">{t.hero.cta}<Arrow /></a>
              <a className="lnk" href="#kontakt">{t.hero.write}</a>
            </div>
          </div>
          <div className="hero-r"><p>{t.hero.side}</p></div>
        </section>

        <section id="projekti" aria-labelledby="projekti-h">
          <h2 id="projekti-h" className="sro">{t.nav.projects}</h2>
          <div className="strips">
            {homeProjects.map((project) => (
              <a key={project.id} className="strip" href={`#${project.id}`} style={tone(project)}>
                <b>{project.name}</b>
                <span>{project.kind[locale]}</span>
              </a>
            ))}
          </div>
          {homeProjects.map((project) => (
            <Project key={project.id} project={project} locale={locale} t={t} />
          ))}
        </section>

        <section id="usluge" className="sec c-paper" aria-labelledby="usluge-h" {...PAPER}>
          <h2 id="usluge-h" className="disp s-title up">{t.services.title}</h2>
          <div>
            {t.services.items.map((item) => (
              <div key={item.name} className="row" data-row>
                <h3>{item.name}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="ai" className="sec c-ink" aria-labelledby="ai-h" data-bg="#0E1012" data-fg="#E3E5E6">
          <div className="ai-grid">
            <div>
              <h2 id="ai-h" className="disp ai-h">{t.ai.title} <AiSlot words={t.ai.words} /></h2>
              <div className="ai-text up">
                <p className="lead">{t.ai.lead}</p>
                <p>{t.ai.search}</p>
              </div>
            </div>
            <AiDemo t={t.ai} />
          </div>
        </section>

        <section id="o-meni" className="sec c-paper" aria-labelledby="o-meni-h" {...PAPER}>
          <h2 id="o-meni-h" className="sro">{t.about.title}</h2>
          <p className="bio" data-bio><span>{t.about.bio}</span></p>
          <ol className="road">
            {t.about.road.map((item) => (
              <li key={item.year} className="up">
                <span className="yr">{item.year}</span>
                <b>{item.title}</b>
                <span>{item.text}</span>
              </li>
            ))}
          </ol>
        </section>

        <section id="kontakt" className="sec c-pick" aria-labelledby="kontakt-h" data-bg="oklch(.81 .125 var(--hue))" data-fg="#0E1012">
          <h2 id="kontakt-h" className="disp p-title wd">
            <span className="ln">{t.contact.title[0]} </span>
            <span className="ln">{t.contact.title[1]}</span>
          </h2>
          <Contact t={t.contact} colors={t.colors} />
          <footer className="foot">
            <span>© {new Date().getFullYear()} {site.brand}</span>
            <div className="soc">
              {site.social.map((profile) => (
                <a key={profile.name} className="lnk" href={profile.url} target="_blank" rel="me noopener">{profile.name}</a>
              ))}
            </div>
            <a className="lnk" href="#top">{t.footer.top}</a>
          </footer>
        </section>
      </main>

      <Motion />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(locale)).replace(/</g, "\\u003c") }} />
    </div>
  );
}
