"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Dictionary } from "@/content/dictionary";
import { site } from "@/content/site";
import { readContact, type ContactError } from "@/lib/contact";

/** Granice nijansi, istim redom kao nazivi boja u rečniku. */
const STOPS = [20, 48, 75, 100, 125, 155, 185, 220, 262, 292, 328, 361];

type State = "idle" | "sending" | "sent" | "send" | "limit";

export function Contact({ t, colors }: { t: Dictionary["contact"]; colors: string[] }) {
  const [hue, setHue] = useState(165);
  const [state, setState] = useState<State>("idle");
  const [errors, setErrors] = useState<ContactError[]>([]);
  const opened = useRef(0);
  const color = colors[STOPS.findIndex((stop) => hue < stop)] ?? colors[0];

  useEffect(() => {
    opened.current = Date.now();
  }, []);

  function pick(value: number) {
    setHue(value);
    document.querySelector<HTMLElement>(".pg")?.style.setProperty("--hue", String(value));
  }

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;
    const form = event.currentTarget;
    const raw = { ...Object.fromEntries(new FormData(form)), color };
    const check = readContact(raw);
    setErrors(check.errors);
    if (check.errors.length) {
      setState("idle");
      form.querySelector<HTMLElement>(`[name="${check.errors[0]}"]`)?.focus();
      return;
    }
    setState("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...raw, elapsed: Date.now() - opened.current }),
      });
      if (response.ok) {
        form.reset();
        setState("sent");
      } else setState(response.status === 429 ? "limit" : "send");
    } catch {
      setState("send");
    }
  }

  const field = (name: ContactError) => ({
    name,
    id: `field-${name}`,
    "aria-invalid": errors.includes(name) || undefined,
    "aria-describedby": errors.includes(name) ? `error-${name}` : undefined,
  });
  const problem = (name: ContactError) =>
    errors.includes(name) && <span className="err" id={`error-${name}`}>{t.errors[name]}</span>;

  return (
    <div className="k-grid">
      <div className="k-left">
        <div>
          <label htmlFor="project-color" className="lead pick">{t.pick} <b>{color}</b>.</label>
          <input
            id="project-color" className="hue" type="range" min={0} max={360} value={hue}
            aria-valuetext={color} onChange={(event) => pick(Number(event.target.value))}
          />
        </div>
        <div className="direct">
          <a className="lnk" href={site.whatsapp} target="_blank" rel="noopener">WhatsApp {site.phone}</a>
          <a className="lnk" href={`mailto:${site.email}`}>{site.email}</a>
        </div>
      </div>
      <form onSubmit={send} noValidate>
        <div className="fld">
          <label htmlFor="field-name">{t.name}</label>
          <input type="text" autoComplete="name" maxLength={100} required {...field("name")} />
          {problem("name")}
        </div>
        <div className="fld">
          <label htmlFor="field-email">{t.email}</label>
          <input type="email" autoComplete="email" maxLength={254} required {...field("email")} />
          {problem("email")}
        </div>
        <div className="fld">
          <label htmlFor="field-message">{t.message}</label>
          <textarea rows={3} maxLength={5000} required {...field("message")} />
          {problem("message")}
        </div>
        <div className="trap" aria-hidden="true">
          <label>Website <input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
        </div>
        <div className="send">
          <button type="submit" className="btn" disabled={state === "sending"}>{state === "sending" ? t.sending : t.send}</button>
          <p role="status">
            {state === "sent" ? <b>{t.sent}</b> : state === "send" || state === "limit" ? <b>{t.errors[state]}</b> : t.promise}
          </p>
        </div>
      </form>
    </div>
  );
}
