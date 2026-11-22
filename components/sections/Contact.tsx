"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type FocusEvent,
  type ChangeEvent,
} from "react";
import { useTranslations } from "next-intl";
import {
  gsap,
  titleReveal,
  paragraphReveal,
  revealUp,
  prefersReducedMotion,
} from "@/lib/animations";
import Magnetic from "@/components/ui/Magnetic";
import {
  WHATSAPP_URL,
  WHATSAPP_PHONE_DISPLAY,
  CONTACT_EMAIL,
} from "@/lib/data";

type FieldName = "name" | "email" | "message";
type FieldErrors = Partial<Record<FieldName, string>>;
type Status = "idle" | "sending" | "success" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MESSAGE_MAX = 1000;

/**
 * Form field with a floating label: on focus the label lifts up and
 * shrinks (GSAP), the accent underline grows from the left (CSS), and a
 * check mark fades in once the field has passed validation.
 */
function FloatingField({
  id,
  name,
  label,
  error,
  valid,
  textarea = false,
  type = "text",
  autoComplete,
  inputMode,
  required = false,
  maxLength,
  onValidate,
  onClear,
  onInput,
}: {
  id: string;
  name: FieldName;
  label: string;
  error?: string;
  valid?: boolean;
  textarea?: boolean;
  type?: string;
  autoComplete?: string;
  inputMode?: "text" | "email";
  required?: boolean;
  maxLength?: number;
  onValidate: (name: FieldName, value: string) => void;
  onClear: (name: FieldName) => void;
  onInput?: (value: string) => void;
}) {
  const labelRef = useRef<HTMLLabelElement>(null);

  const lift = (up: boolean) => {
    if (!labelRef.current) return;
    gsap.to(labelRef.current, {
      y: up ? -22 : 0,
      scale: up ? 0.8 : 1,
      color: up ? "#4F8EF7" : "#8a8a8e",
      duration: 0.3,
      ease: "power3.out",
      overwrite: true,
    });
  };

  const onFocus = () => lift(true);
  const onBlur = (e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = e.target.value;
    if (!value.trim()) lift(false);
    onValidate(name, value); // inline validation on blur, not per keystroke
  };
  const handleInput = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (error) onClear(name); // clear the error as soon as the user fixes it
    onInput?.(e.target.value);
  };

  const describedBy = error ? `${id}-error` : undefined;
  const sharedProps = {
    id,
    name,
    onFocus,
    onBlur,
    onChange: handleInput,
    required,
    maxLength,
    "aria-invalid": !!error,
    "aria-describedby": describedBy,
    className:
      "peer w-full border-b border-line bg-transparent px-0 pb-3 pt-6 pr-7 text-fg placeholder-transparent focus:outline-none",
  };

  return (
    <div>
      <div
        className={`field-wrap relative ${error ? "field-error" : ""} ${
          valid ? "field-valid" : ""
        }`}
      >
        <label
          ref={labelRef}
          htmlFor={id}
          className="pointer-events-none absolute left-0 top-6 origin-left text-muted will-change-transform"
        >
          {label}
          {required && (
            <span aria-hidden="true" className="ml-0.5 text-accent">
              *
            </span>
          )}
        </label>

        {textarea ? (
          <textarea
            {...sharedProps}
            rows={5}
            className={`${sharedProps.className} resize-none`}
          />
        ) : (
          <input
            {...sharedProps}
            type={type}
            autoComplete={autoComplete}
            inputMode={inputMode}
          />
        )}

        {/* Validity check: fades in once the field is valid */}
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`pointer-events-none absolute right-0 top-7 h-4 w-4 text-accent transition-all duration-300 ${
            valid && !error
              ? "scale-100 opacity-100"
              : "scale-50 opacity-0"
          }`}
        >
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </div>

      <div className="mt-2 flex min-h-[1.25rem] items-start justify-between gap-3">
        {error ? (
          <p id={`${id}-error`} role="alert" className="text-sm text-red-400">
            {error}
          </p>
        ) : (
          <span />
        )}
      </div>
    </div>
  );
}

export default function Contact() {
  const t = useTranslations("contact");
  const rootRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [valid, setValid] = useState<Partial<Record<FieldName, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [messageLen, setMessageLen] = useState(0);
  const successRef = useRef<HTMLHeadingElement>(null);

  // Move focus to the confirmation once the message is sent, so screen
  // reader users aren't stranded on a button that no longer exists.
  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      revealUp("[data-contact-reveal]", rootRef.current!, {
        scrollTrigger: {
          trigger: rootRef.current!,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });
      if (titleRef.current) titleReveal(titleRef.current);
      if (subtitleRef.current) paragraphReveal(subtitleRef.current);
    }, rootRef);
    return () => ctx.revert();
  }, []);

  const validateField = (name: FieldName, raw: string): string | undefined => {
    const value = raw.trim();
    if (name === "name") {
      if (!value) return t("form.errors.nameRequired");
    }
    if (name === "email") {
      if (!value) return t("form.errors.emailRequired");
      if (!EMAIL_RE.test(value)) return t("form.errors.emailInvalid");
    }
    if (name === "message") {
      if (!value) return t("form.errors.messageRequired");
      if (value.length < 10) return t("form.errors.messageTooShort");
    }
    return undefined;
  };

  // Inline validation on blur: record both the error and the valid state.
  const onValidate = (name: FieldName, value: string) => {
    const err = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: err }));
    setValid((prev) => ({ ...prev, [name]: !err }));
  };

  const clearError = (name: FieldName) => {
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const next: FieldErrors = {};
    (["name", "email", "message"] as FieldName[]).forEach((field) => {
      const err = validateField(field, String(data.get(field) ?? ""));
      if (err) next[field] = err;
    });

    setErrors(next);
    if (Object.keys(next).length > 0) {
      // Focus management: jump to the first invalid field.
      const first = (["name", "email", "message"] as FieldName[]).find(
        (f) => next[f]
      );
      if (first) form.querySelector<HTMLElement>(`#contact-${first}`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(data.get("name")).trim(),
          email: String(data.get("email")).trim(),
          message: String(data.get("message")).trim(),
        }),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      setStatus("success");
      form.reset();
      setValid({});
      setMessageLen(0);
    } catch {
      setStatus("error");
    }
  };

  const resetForm = () => {
    setStatus("idle");
    setErrors({});
    setValid({});
    setMessageLen(0);
  };

  return (
    <section
      id="contact"
      ref={rootRef}
      className="relative overflow-hidden border-t border-line py-28 md:py-40"
    >
      {/* Decorative accent spotlight — anchors the section to the brand */}
      <div className="contact-glow" aria-hidden="true" />
      <span
        aria-hidden="true"
        className="aura aura-violet aura-drift left-[-8%] top-[-6%] h-[32rem] w-[32rem] opacity-45"
      />

      <span
        className="section-number -top-2 left-1/2 -translate-x-1/2"
        aria-hidden="true"
      >
        06
      </span>

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid gap-y-16 lg:grid-cols-[5fr_7fr] lg:gap-x-20">
          {/* ── Left: identity + direct channels ───────────────────── */}
          <div className="lg:pt-4">
            <p data-contact-reveal className="section-label mb-6">
              {t("label")}
            </p>
            <h2
              ref={titleRef}
              className="mb-6 font-display text-display-lg italic leading-[1.05] text-fg"
            >
              {t("title")}
            </h2>
            <p ref={subtitleRef} className="max-w-md text-lg text-muted">
              {t("subtitle")}
            </p>

            {/* Availability status */}
            <div
              data-contact-reveal
              className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/60 px-4 py-2"
            >
              <span className="status-dot" aria-hidden="true" />
              <span className="text-xs font-medium uppercase tracking-widest text-fg/90">
                {t("availability")}
              </span>
            </div>

            {/* Direct channels */}
            <div className="mt-12">
              <p
                data-contact-reveal
                className="mb-5 text-xs uppercase tracking-widest text-muted"
              >
                {t("directLabel")}
              </p>

              <div data-contact-reveal className="flex flex-col gap-3">
                <Magnetic strength={0.15}>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-row group flex items-center gap-4 rounded-2xl border border-line bg-surface/40 px-5 py-4 hover:!transform-none"
                  >
                    <span className="contact-row-icon text-[#25D366]">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="h-5 w-5"
                      >
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.497.1-.198.05-.371-.025-.52-.074-.149-.668-1.612-.916-2.207-.241-.579-.486-.5-.668-.51l-.571-.01c-.198 0-.52.074-.793.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.064 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                      </svg>
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[0.7rem] uppercase tracking-widest text-muted">
                        {t("whatsapp")}
                      </span>
                      <span className="block truncate text-sm text-fg transition-colors duration-300 group-hover:text-[#25D366]">
                        {WHATSAPP_PHONE_DISPLAY}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="ml-auto text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-fg"
                    >
                      →
                    </span>
                  </a>
                </Magnetic>

                <Magnetic strength={0.15}>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="contact-row group flex items-center gap-4 rounded-2xl border border-line bg-surface/40 px-5 py-4 hover:!transform-none"
                  >
                    <span className="contact-row-icon text-accent">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.6}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5"
                      >
                        <rect x="2" y="4" width="20" height="16" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[0.7rem] uppercase tracking-widest text-muted">
                        {t("emailLabel")}
                      </span>
                      <span className="block truncate text-sm text-fg transition-colors duration-300 group-hover:text-accent">
                        {CONTACT_EMAIL}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="ml-auto text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-fg"
                    >
                      →
                    </span>
                  </a>
                </Magnetic>
              </div>
            </div>
          </div>

          {/* ── Right: form card ───────────────────────────────────── */}
          <div data-contact-reveal>
            <div className="card-premium relative rounded-3xl border border-line bg-surface/50 p-7 backdrop-blur-sm sm:p-9 md:p-10">
              {status === "success" ? (
                <div
                  className="success-panel flex flex-col items-center py-10 text-center"
                  role="status"
                  aria-live="polite"
                >
                  <span className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full border border-accent/40 bg-accent/10 text-accent">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-7 w-7"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  <h3
                    ref={successRef}
                    tabIndex={-1}
                    className="mb-3 font-display text-2xl italic text-fg focus:outline-none"
                  >
                    {t("form.successTitle")}
                  </h3>
                  <p className="mb-8 max-w-sm text-muted">{t("form.success")}</p>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="text-sm font-medium text-accent underline-offset-4 transition-colors hover:underline"
                  >
                    {t("form.sendAnother")}
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="space-y-2">
                  <div className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
                    <FloatingField
                      id="contact-name"
                      name="name"
                      label={t("form.name")}
                      autoComplete="name"
                      required
                      error={errors.name}
                      valid={valid.name}
                      onValidate={onValidate}
                      onClear={clearError}
                    />
                    <FloatingField
                      id="contact-email"
                      name="email"
                      type="email"
                      inputMode="email"
                      label={t("form.email")}
                      autoComplete="email"
                      required
                      error={errors.email}
                      valid={valid.email}
                      onValidate={onValidate}
                      onClear={clearError}
                    />
                  </div>

                  <FloatingField
                    id="contact-message"
                    name="message"
                    label={t("form.message")}
                    textarea
                    required
                    maxLength={MESSAGE_MAX}
                    error={errors.message}
                    valid={valid.message}
                    onValidate={onValidate}
                    onClear={clearError}
                    onInput={(v) => setMessageLen(v.length)}
                  />

                  {/* Character counter */}
                  <div className="flex justify-end">
                    <span
                      className={`text-xs tabular-nums ${
                        messageLen > MESSAGE_MAX - 50
                          ? "text-red-400"
                          : "text-muted/70"
                      }`}
                    >
                      {messageLen} / {MESSAGE_MAX}
                    </span>
                  </div>

                  <div className="pt-5">
                    <Magnetic strength={0.2}>
                      <button
                        type="submit"
                        disabled={status === "sending"}
                        className="btn-fill flex w-full items-center justify-center gap-2.5 rounded-full border border-accent px-8 py-4 text-sm font-semibold text-fg transition-colors duration-300 hover:text-base disabled:cursor-not-allowed disabled:opacity-70"
                      >
                        {status === "sending" && (
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            fill="none"
                            className="h-4 w-4 animate-spin"
                          >
                            <circle
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeOpacity="0.25"
                              strokeWidth="3"
                            />
                            <path
                              d="M22 12a10 10 0 0 1-10 10"
                              stroke="currentColor"
                              strokeWidth="3"
                              strokeLinecap="round"
                            />
                          </svg>
                        )}
                        {status === "sending"
                          ? t("form.sending")
                          : t("form.submit")}
                      </button>
                    </Magnetic>

                    <div aria-live="polite" className="mt-4 text-center">
                      {status === "error" && (
                        <p role="alert" className="text-sm text-red-400">
                          {t("form.error")}
                        </p>
                      )}
                    </div>

                    <p className="mt-4 text-center text-xs text-muted/70">
                      {t("responseTime")}
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
