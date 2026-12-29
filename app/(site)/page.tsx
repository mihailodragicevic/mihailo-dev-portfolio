import { Arrow } from "@/components/Arrow";
import { Contact } from "@/components/Contact";
import { Motion } from "@/components/Motion";
import { Nav } from "@/components/Nav";
import { Pic } from "@/components/Pic";
import { Project, tone } from "@/components/Project";
import { t } from "@/content/dictionary";
import { homeProjects } from "@/content/projects";
import { site } from "@/content/site";
import { jsonLd } from "@/lib/jsonld";

const PAPER = { "data-bg": "#E3E5E6", "data-fg": "#0E1012" };

export default function Home() {
  const [firstName, lastName] = site.person.split(" ");

  return (
    <div className="pg">
      <a className="skip" href="#projects">{t.skip}</a>
      <Nav t={t.nav} />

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
              <a className="btn" href="#projects">{t.hero.cta}<Arrow /></a>
              <a className="lnk" href="#contact">{t.hero.write}</a>
            </div>
          </div>
          <div className="hero-r"><p>{t.hero.side}</p></div>
        </section>

        <section id="projects" aria-labelledby="projects-h">
          <h2 id="projects-h" className="sro">{t.nav.projects}</h2>
          <div className="strips">
            {homeProjects.map((project) => (
              <a key={project.id} className="strip" href={`#${project.id}`} style={tone(project)}>
                <b>{project.name}</b>
                <span>{project.kind}</span>
              </a>
            ))}
          </div>
          {homeProjects.map((project) => (
            <Project key={project.id} project={project} t={t} />
          ))}
        </section>

        <section id="services" className="sec c-paper" aria-labelledby="services-h" {...PAPER}>
          <h2 id="services-h" className="disp s-title up">{t.services.title}</h2>
          <div>
            {t.services.items.map((item) => (
              <div key={item.name} className="row" data-row>
                <h3>{item.name}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="sec c-paper s-about" aria-labelledby="about-h" {...PAPER}>
          <h2 id="about-h" className="sro">{t.about.title}</h2>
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

        <section id="contact" className="sec c-pick" aria-labelledby="contact-h" data-bg="oklch(.81 .125 var(--hue))" data-fg="#0E1012">
          <h2 id="contact-h" className="disp p-title wd">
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()).replace(/</g, "\\u003c") }} />
    </div>
  );
}
