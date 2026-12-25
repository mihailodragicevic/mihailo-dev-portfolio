import type { CSSProperties } from "react";
import type { Locale } from "@/content/site";
import type { Dictionary } from "@/content/dictionary";
import type { Project as ProjectData } from "@/content/projects";
import { Arrow } from "./Arrow";
import { GrilFlow } from "./GrilFlow";
import { Pic } from "./Pic";

type Props = { project: ProjectData; locale: Locale; t: Dictionary };

export const tone = (project: ProjectData) =>
  ({ "--bg": project.bg, "--fg": project.fg }) as CSSProperties;

function OpenSite({ project, t }: { project: ProjectData; t: Dictionary }) {
  if (!project.url) return null;
  return (
    <a className="btn" href={project.url} target="_blank" rel="noopener">
      {t.openSite}
      <span className="sro"> {project.name}, {t.newTab}</span>
      <Arrow />
    </a>
  );
}

function Quote({ project, locale }: { project: ProjectData; locale: Locale }) {
  if (!project.quote) return null;
  return (
    <figure className="up">
      <blockquote className="quote">{project.quote.text[locale]}</blockquote>
      <figcaption className="by">{project.quote.by}, {project.quote.role[locale]}</figcaption>
    </figure>
  );
}

function Phone({ project, locale, sizes }: { project: ProjectData; locale: Locale; sizes: string }) {
  if (!project.phone) return null;
  return (
    <div className="ph">
      <Pic {...project.phone} alt={project.phone.alt[locale]} sizes={sizes} />
    </div>
  );
}

function Split({ project, locale, t }: Props) {
  return (
    <div className="a-grid">
      <div className="a-text">
        <div className="up stack">
          <p className="lead">{project.lead[locale]}</p>
          {project.note && <p>{project.note[locale]}</p>}
          <OpenSite project={project} t={t} />
        </div>
        <Quote project={project} locale={locale} />
      </div>
      <div className="a-media">
        {project.desktop && (
          <div className="a-m1">
            <Pic {...project.desktop} className="shot up" alt={project.desktop.alt[locale]} sizes="(max-width: 1120px) 96vw, 62vw" />
          </div>
        )}
        {project.second && (
          <div className="a-m2" data-speed="-.16">
            <Pic {...project.second} className="shot" alt={project.second.alt[locale]} sizes="(max-width: 1120px) 60vw, 34vw" />
          </div>
        )}
        <div className="a-m3" data-speed="-.3">
          <Phone project={project} locale={locale} sizes="(max-width: 640px) 142px, 228px" />
        </div>
      </div>
    </div>
  );
}

function Wide({ project, locale, t }: Props) {
  return (
    <>
      <div className="b-media">
        <div data-tilt>
          {project.desktop && (
            <Pic {...project.desktop} className="shot" alt={project.desktop.alt[locale]} sizes="94vw" />
          )}
        </div>
      </div>
      <div className="b-grid">
        <div className="up stack">
          <p className="lead">{project.lead[locale]}</p>
          {project.note && <p>{project.note[locale]}</p>}
          <OpenSite project={project} t={t} />
        </div>
        <Quote project={project} locale={locale} />
        <div className="b-phone" data-speed="-.18">
          <Phone project={project} locale={locale} sizes="(max-width: 640px) 170px, 260px" />
        </div>
      </div>
    </>
  );
}

export function Project({ project, locale, t }: Props) {
  const title = (
    <h3 className="disp p-title wd">
      {project.nameLines
        ? project.nameLines.map((line, i) => <span key={line} className="ln">{line}{i < project.nameLines!.length - 1 ? " " : ""}</span>)
        : project.name}
    </h3>
  );
  return (
    <article id={project.id} className="sec" style={tone(project)} data-bg={project.bg} data-fg={project.fg}>
      {project.layout === "gril" ? (
        <>
          <div className="g-head">
            {title}
            <div className="up stack tight">
              {project.note && <p className="strong">{project.note[locale]}</p>}
              <p className="lead">{project.lead[locale]}</p>
              {project.links && (
                <div className="g-links">
                  {project.links.map((link, i) => (
                    <a key={link.url} className={i === 0 ? "btn" : "lnk"} href={link.url} target="_blank" rel="noopener">
                      {link.label[locale]}
                      <span className="sro">, {project.name}, {t.newTab}</span>
                      {i === 0 && <Arrow />}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
          <GrilFlow t={t.gril} />
        </>
      ) : (
        <>
          {title}
          {project.layout === "split" ? <Split project={project} locale={locale} t={t} /> : <Wide project={project} locale={locale} t={t} />}
        </>
      )}
    </article>
  );
}
