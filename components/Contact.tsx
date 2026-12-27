"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Dictionary } from "@/content/dictionary";
import { site } from "@/content/site";
import { readContact, type ContactError } from "@/lib/contact";
import { Arrow } from "./Arrow";

/** Granice nijansi, istim redom kao nazivi boja u rečniku. */
const STOPS = [20, 48, 75, 100, 125, 155, 185, 220, 262, 292, 328, 361];

type State = "idle" | "sending" | "sent" | "send" | "limit";

export function Contact({ t, colors }: { t: Dictionary["contact"]; colors: string[] }) {
  const [hue, setHue] = useState(165);
  const [state, setState] = useState<State>("idle");
  const [errors, setErrors] = useState<ContactError[]>([]);
  const [tried, setTried] = useState(false);
  const [services, setServices] = useState<string[]>([]);
  const [budget, setBudget] = useState("");
  const [sentTo, setSentTo] = useState("");
  const opened = useRef(0);
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const color = colors[STOPS.findIndex((stop) => hue < stop)] ?? colors[0];

  useEffect(() => {
    opened.current = Date.now();
  }, []);

  useEffect(() => {
    if (state === "sent") done.current?.focus();
  }, [state]);

  function pick(value: number) {
    setHue(value);
    document.querySelector<HTMLElement>(".pg")?.style.setProperty("--hue", String(value));
  }

  function toggle(id: string) {
    setServices((list) => (list.includes(id) ? list.filter((item) => item !== id) : [...t.services.map((s) => s.id).filter((s) => s === id || list.includes(s))]));
  }

  const values = () => {
    const data = new FormData(form.current!);
    return { name: data.get("name"), email: data.get("email"), message: data.get("message"), website: data.get("website"), services, budget, color };
  };

  // Posle prvog pokušaja slanja greške nestaju čim se polje ispravi.
  function recheck() {
    if (tried) setErrors(readContact(values()).errors);
  }

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;
    const raw = values();
    const check = readContact(raw);
    setTried(true);
    setErrors(check.errors);
    if (check.errors.length) {
      setState("idle");
      form.current?.querySelector<HTMLElement>(`[name="${check.errors[0]}"]`)?.focus();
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
        setSentTo(check.data.email);
        setState("sent");
      } else setState(response.status === 429 ? "limit" : "send");
    } catch {
      setState("send");
    }
  }

  function again() {
    form.current?.reset();
    setServices([]);
    setBudget("");
    setErrors([]);
    setTried(false);
    setState("idle");
  }

  const field = (name: ContactError, hint?: string) => ({
    name,
    id: `field-${name}`,
    "aria-invalid": errors.includes(name) || undefined,
    "aria-describedby": errors.includes(name) ? `error-${name}` : hint,
  });
  const problem = (name: ContactError) =>
    errors.includes(name) && <span className="err" id={`error-${name}`}>{t.errors[name]}</span>;

  const picked = t.services.filter((s) => services.includes(s.id)).map((s) => s.label);
  const making = picked.length ? new Intl.ListFormat("en", { type: "conjunction" }).format(picked) : t.briefNone;
  const money = t.budgets.find((b) => b.id === budget)?.label;
  const summary = `${making}${money ? `, ${money}` : ""}. ${t.briefColor} ${color}.`;
  const swatch = { background: `oklch(.81 .125 ${hue})` };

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
          <p>{t.direct}</p>
          <a className="lnk" href={site.whatsapp} target="_blank" rel="noopener">WhatsApp {site.phone}</a>
          <a className="lnk" href={`mailto:${site.email}`}>{site.email}</a>
        </div>
      </div>

      {state === "sent" ? (
        <div className="done" ref={done} tabIndex={-1} role="status">
          <span className="done-mark" style={swatch} aria-hidden="true">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6"><path d="M5 12.5 10 17.5 19 7" /></svg>
          </span>
          <p className="done-title">{t.sentTitle}</p>
          <p>{t.sentBody} <b>{sentTo}</b>.</p>
          <p className="done-brief">{summary}</p>
          <button type="button" className="lnk" onClick={again}>{t.again}</button>
        </div>
      ) : (
        <form ref={form} className="brief" onSubmit={send} onInput={recheck} noValidate>
          <fieldset className="q">
            <legend><span className="q-n" aria-hidden="true">1</span>{t.what}</legend>
            <p className="q-hint">{t.whatHint}</p>
            <div className="chips">
              {t.services.map((s) => (
                <label key={s.id} className="chip">
                  <input type="checkbox" name="services" value={s.id} checked={services.includes(s.id)} onChange={() => toggle(s.id)} />
                  <span>{s.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="q">
            <legend><span className="q-n" aria-hidden="true">2</span>{t.budget}</legend>
            <p className="q-hint">{t.budgetHint}</p>
            <div className="chips">
              {t.budgets.map((b) => (
                <label key={b.id} className="chip">
                  <input type="radio" name="budget" value={b.id} checked={budget === b.id} onChange={() => setBudget(b.id)}
                    onClick={() => budget === b.id && setBudget("")} />
                  <span>{b.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="q">
            <legend><span className="q-n" aria-hidden="true">3</span>{t.you}</legend>
            <div className="two">
              <div className="fld">
                <label htmlFor="field-name">{t.name}</label>
                <input type="text" autoComplete="name" maxLength={100} required {...field("name")} />
                {problem("name")}
              </div>
              <div className="fld">
                <label htmlFor="field-email">{t.email}</label>
                <input type="email" autoComplete="email" inputMode="email" maxLength={254} required {...field("email")} />
                {problem("email")}
              </div>
            </div>
            <div className="fld">
              <label htmlFor="field-message">{t.message}</label>
              <textarea rows={4} maxLength={5000} required placeholder={t.placeholder} {...field("message", "message-hint")} />
              {problem("message") || <span className="fld-hint" id="message-hint">{t.hint}</span>}
            </div>
          </fieldset>

          <div className="trap" aria-hidden="true">
            <label>Website <input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
          </div>

          <div className="sum" aria-live="polite">
            <span className="sum-swatch" style={swatch} aria-hidden="true" />
            <p><span className="sum-k">{t.brief}</span>{summary}</p>
          </div>

          <div className="send">
            <button type="submit" className="btn" disabled={state === "sending"}>
              {state === "sending" ? t.sending : t.send}
              <Arrow />
            </button>
            <p role="status">{state === "send" || state === "limit" ? <b>{t.errors[state]}</b> : t.promise}</p>
          </div>
        </form>
      )}
    </div>
  );
}
