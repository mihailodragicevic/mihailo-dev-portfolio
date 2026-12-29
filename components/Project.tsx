import type { CSSProperties } from "react";
import type { Dictionary } from "@/content/dictionary";
import type { Project as ProjectData } from "@/content/projects";
import { Arrow } from "./Arrow";
import { GrilFlow } from "./GrilFlow";
import { Pic } from "./Pic";

type Props = { project: ProjectData; t: Dictionary };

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

function Quote({ project }: { project: ProjectData }) {
  if (!project.quote) return null;
  return (
    <figure className="up">
      <blockquote className="quote">{project.quote.text}</blockquote>
      <figcaption className="by">{project.quote.by}, {project.quote.role}</figcaption>
    </figure>
  );
}

function Phone({ project, sizes }: { project: ProjectData; sizes: string }) {
  if (!project.phone) return null;
  return (
    <div className="ph">
      <Pic {...project.phone} alt={project.phone.alt} sizes={sizes} />
    </div>
  );
}

/** Prvi link je dugme, ostali su podvučeni. */
function Links({ project, t }: Props) {
  if (!project.links) return null;
  return (
    <div className="g-links">
      {project.links.map((link, i) => (
        <a key={link.url} className={i === 0 ? "btn" : "lnk"} href={link.url} target="_blank" rel="noopener">
          {link.label}
          <span className="sro">, {project.name}, {t.newTab}</span>
          {i === 0 && <Arrow />}
        </a>
      ))}
    </div>
  );
}

function Split({ project, t }: Props) {
  return (
    <div className="a-grid">
      <div className="a-text">
        <div className="up stack">
          <p className="lead">{project.lead}</p>
          {project.note && <p>{project.note}</p>}
          <OpenSite project={project} t={t} />
        </div>
        <Quote project={project} />
      </div>
      <div className="a-media">
        {project.desktop && (
          <div className="a-m1">
            <Pic {...project.desktop} className="shot up" alt={project.desktop.alt} sizes="(max-width: 1120px) 96vw, 62vw" />
          </div>
        )}
        {project.second && (
          <div className="a-m2" data-speed="-.16">
            <Pic {...project.second} className="shot" alt={project.second.alt} sizes="(max-width: 1120px) 60vw, 34vw" />
          </div>
        )}
        <div className="a-m3" data-speed="-.3">
          <Phone project={project} sizes="(max-width: 640px) 142px, 228px" />
        </div>
      </div>
    </div>
  );
}

function Wide({ project, t }: Props) {
  return (
    <>
      <div className="b-media">
        <div data-tilt>
          {project.desktop && (
            <Pic {...project.desktop} className="shot" alt={project.desktop.alt} sizes="94vw" />
          )}
        </div>
      </div>
      <div className="b-grid">
        <div className="up stack">
          <p className="lead">{project.lead}</p>
          {project.note && <p>{project.note}</p>}
          <OpenSite project={project} t={t} />
        </div>
        <Quote project={project} />
        <div className="b-phone" data-speed="-.18">
          <Phone project={project} sizes="(max-width: 640px) 170px, 260px" />
        </div>
      </div>
    </>
  );
}

/** Sajt grila, ispod priče o porudžbini. */
function GrilSite({ project, t }: Props) {
  if (!project.desktop || !project.url) return null;
  return (
    <div className="g-site">
      <div className="up stack">
        <h4 className="disp g-site-t">{t.gril.site.title}</h4>
        <p>{t.gril.site.text}</p>
        <a className="btn" href={project.url} target="_blank" rel="noopener">
          {t.gril.site.open}
          <span className="sro">, {project.name}, {t.newTab}</span>
          <Arrow />
        </a>
      </div>
      <div className="g-site-m">
        <Pic {...project.desktop} className="shot up" alt={project.desktop.alt} sizes="(max-width: 1120px) 94vw, 62vw" />
        <div className="g-site-p" data-speed="-.08">
          <Phone project={project} sizes="(max-width: 640px) 120px, 210px" />
        </div>
      </div>
    </div>
  );
}

/** Aplikacija koja može da se proba: kako zakazuje mušterija i šta vidi frizer. */
function App({ project, t }: Props) {
  return (
    <div className="c-grid">
      <div className="c-phones">
        <div className="ph c-ph1">
          {project.phone && <Pic {...project.phone} alt={project.phone.alt} sizes="(max-width: 640px) 44vw, 250px" />}
        </div>
        <div className="ph c-ph2">
          {project.second && <Pic {...project.second} alt={project.second.alt} sizes="(max-width: 640px) 44vw, 250px" />}
        </div>
      </div>
      <div className="up stack c-text">
        <p className="lead">{project.lead}</p>
        {project.note && <p>{project.note}</p>}
        <Links project={project} t={t} />
      </div>
      {project.desktop && (
        <div className="c-panel">
          <div data-tilt><Pic {...project.desktop} className="shot" alt={project.desktop.alt} sizes="94vw" /></div>
        </div>
      )}
    </div>
  );
}

export function Project({ project, t }: Props) {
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
              {project.note && <p className="strong">{project.note}</p>}
              <p className="lead">{project.lead}</p>
              <Links project={project} t={t} />
            </div>
          </div>
          <GrilFlow t={t.gril} />
          <GrilSite project={project} t={t} />
        </>
      ) : project.layout === "app" ? (
        <>
          <div className="c-head">{title}<span className="pole" aria-hidden="true" /></div>
          <App project={project} t={t} />
        </>
      ) : (
        <>
          {title}
          {project.layout === "split" ? <Split project={project} t={t} /> : <Wide project={project} t={t} />}
        </>
      )}
    </article>
  );
}
