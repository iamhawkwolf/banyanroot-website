"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { useForm, useWatch, type FieldPath, type SubmitErrorHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, LazyMotion, domAnimation, m } from "motion/react";
import { AlertCircle, ArrowRight, Check, Mail, MessageCircle, RotateCcw } from "lucide-react";
import {
  CLIENT_COUNT_OPTIONS,
  INTEREST_OPTIONS,
  TEAM_SIZE_OPTIONS,
  formatIndianPhone,
  leadSchema,
  normalizeIndianPhone,
  type LeadInput,
} from "@/lib/lead-schema";
import { APP_URL, CONTACT_EMAIL, REPLY_PROMISE, WHATSAPP_NUMBER } from "@/config/site";

type Status = "idle" | "submitting" | "ticking" | "success" | "fallback";

const UTM_KEY = "br_utm";
const nowMs = () => Date.now();

function readUtm(): { utmSource: string; utmMedium: string; utmCampaign: string } {
  const empty = { utmSource: "", utmMedium: "", utmCampaign: "" };
  try {
    const q = new URLSearchParams(window.location.search);
    const fromUrl = {
      utmSource: (q.get("utm_source") || "").slice(0, 100),
      utmMedium: (q.get("utm_medium") || "").slice(0, 100),
      utmCampaign: (q.get("utm_campaign") || "").slice(0, 100),
    };
    if (fromUrl.utmSource || fromUrl.utmMedium || fromUrl.utmCampaign) {
      sessionStorage.setItem(UTM_KEY, JSON.stringify(fromUrl));
      return fromUrl;
    }
    const saved = sessionStorage.getItem(UTM_KEY);
    return saved ? { ...empty, ...JSON.parse(saved) } : empty;
  } catch {
    return empty;
  }
}

const DEFAULTS: LeadInput = {
  name: "",
  email: "",
  phone: "",
  consultancy: "",
  city: "",
  clientCount: undefined,
  teamSize: undefined,
  interests: [],
  message: "",
  consent: false,
  bm_trap: "",
  startedAt: 0,
  pageUrl: "",
  utmSource: "",
  utmMedium: "",
  utmCampaign: "",
};

export function EnquiryForm({ source = "form" }: { source?: string }) {
  const uid = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [formError, setFormError] = useState<string | null>(null);
  const [summary, setSummary] = useState<string | null>(null);
  const [firstName, setFirstName] = useState("");
  const panelRef = useRef<HTMLHeadingElement>(null);

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    control,
    reset,
    formState: { errors },
  } = useForm<LeadInput>({
    resolver: zodResolver(leadSchema),
    mode: "onTouched",
    reValidateMode: "onChange",
    defaultValues: DEFAULTS,
  });

  // Start the 3-second clock when the form is on screen, and pick up campaign tags.
  useEffect(() => {
    setValue("startedAt", nowMs());
    const utm = readUtm();
    setValue("utmSource", utm.utmSource);
    setValue("utmMedium", utm.utmMedium);
    setValue("utmCampaign", utm.utmCampaign);
    setValue("pageUrl", `${window.location.origin}${window.location.pathname}`);
  }, [setValue]);

  const values = useWatch({ control });
  const done = [
    (values.name ?? "").trim().length >= 2,
    z.email().safeParse((values.email ?? "").trim()).success,
    normalizeIndianPhone(values.phone ?? "") !== null,
    (values.consultancy ?? "").trim().length >= 2,
    values.consent === true,
  ];
  const doneCount = done.filter(Boolean).length;
  const messageLength = (values.message || "").length;

  async function onValid(data: LeadInput) {
    setFormError(null);
    setSummary(null);
    setStatus("submitting");
    const shownAt = nowMs();
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, startedAt: data.startedAt || nowMs() }),
      });
      const body = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        code?: string;
        fieldErrors?: Record<string, string>;
      };

      if (res.ok && body.ok) {
        // Let the progress ring be seen, then the tick.
        await new Promise((r) => setTimeout(r, Math.max(0, 900 - (nowMs() - shownAt))));
        setFirstName(data.name.trim().split(/\s+/)[0] ?? "");
        setStatus("ticking");
        await new Promise((r) => setTimeout(r, 1100));
        setStatus("success");
        return;
      }

      setStatus("idle");
      if (res.status === 422 && body.fieldErrors) {
        for (const [field, message] of Object.entries(body.fieldErrors)) {
          setError(field as FieldPath<LeadInput>, { type: "server", message }, { shouldFocus: true });
        }
        setSummary("Please check the fields marked below.");
        return;
      }
      if (body.code === "too_fast") {
        setFormError("That was very quick. Please check your details and send it again.");
        return;
      }
      if (body.code === "rate_limited") {
        setStatus("fallback");
        return;
      }
      setStatus("fallback");
    } catch {
      setStatus("fallback");
    }
  }

  const onInvalid: SubmitErrorHandler<LeadInput> = (errs) => {
    const n = Object.keys(errs).length;
    setFormError(null);
    setSummary(n === 1 ? "Please check the 1 field marked below." : `Please check the ${n} fields marked below.`);
  };

  function startOver() {
    reset({ ...DEFAULTS, startedAt: nowMs(), ...readUtm(), pageUrl: `${window.location.origin}${window.location.pathname}` });
    setStatus("idle");
    setFormError(null);
    setSummary(null);
  }

  // Move focus to the result so screen-reader and keyboard users land on it.
  useEffect(() => {
    if (status === "success" || status === "fallback") panelRef.current?.focus();
  }, [status]);

  const busy = status === "submitting" || status === "ticking";
  const idBase = `${uid}-enq`;

  return (
    <LazyMotion features={domAnimation}>
      <div
        data-source={source}
        className="on-light relative overflow-hidden rounded-[28px] bg-card p-6 text-ink shadow-[0_40px_90px_-30px_rgba(0,0,0,0.55)] md:p-10"
      >
        <AnimatePresence mode="wait" initial={false}>
          {status === "success" ? (
            <m.div
              key="success"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="py-10 text-center"
            >
              <svg viewBox="0 0 80 80" className="mx-auto h-24 w-24" aria-hidden="true">
                <circle cx="40" cy="40" r="36" fill="none" stroke="#28b642" strokeWidth="3" pathLength={1} className="draw" />
                <path d="M24 41l11 11 21-23" fill="none" stroke="#1a752a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" pathLength={1} className="draw" style={{ animationDelay: "0.5s" }} />
              </svg>
              <h3 ref={panelRef} tabIndex={-1} role="status" className="mt-6 text-3xl font-semibold tracking-[-0.025em] focus:outline-none">
                Thank you{firstName ? `, ${firstName}` : ""}.
              </h3>
              <p className="mx-auto mt-3 max-w-md text-ink-2">
                We have your enquiry. {REPLY_PROMISE}
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a href={APP_URL} target="_blank" rel="noopener" className="btn btn-primary-light">
                  Try the live demo while you wait
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
                <button type="button" onClick={startOver} className="btn btn-quiet">
                  Send another enquiry
                </button>
              </div>
            </m.div>
          ) : status === "fallback" ? (
            <m.div
              key="fallback"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="py-6"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-blue-ink/10 text-blue-ink">
                <AlertCircle size={24} aria-hidden="true" />
              </span>
              <h3 ref={panelRef} tabIndex={-1} role="alert" className="mt-5 text-2xl font-semibold tracking-[-0.02em] focus:outline-none">
                We could not send that automatically
              </h3>
              <p className="mt-3 max-w-lg text-ink-2">
                Nothing is lost on your side: your details are still in this form.{" "}
                {CONTACT_EMAIL || WHATSAPP_NUMBER
                  ? "Please email us or message us on WhatsApp and we will pick it up from there."
                  : "Please try again in a few minutes."}
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {CONTACT_EMAIL && (
                  <a
                    className="btn btn-primary-light"
                    href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Banyanroot walkthrough enquiry")}`}
                  >
                    <Mail size={18} aria-hidden="true" />
                    Email us
                  </a>
                )}
                {WHATSAPP_NUMBER && (
                  <a
                    className="btn btn-quiet"
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello, I would like a Banyanroot walkthrough.")}`}
                    target="_blank"
                    rel="noopener"
                  >
                    <MessageCircle size={18} aria-hidden="true" />
                    WhatsApp us
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
                <button type="button" className="btn btn-quiet" onClick={() => setStatus("idle")}>
                  <RotateCcw size={18} aria-hidden="true" />
                  Back to the form
                </button>
              </div>
            </m.div>
          ) : (
            <m.form
              key="form"
              noValidate
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              onSubmit={handleSubmit(onValid, onInvalid)}
              aria-label="Enquiry form"
              className="space-y-9"
            >
              <div>
                <div className="flex items-end justify-between gap-4">
                  <p className="text-sm font-semibold text-ink-2">
                    <span aria-hidden="true">{doneCount} of 5</span>
                    <span className="sr-only">{doneCount} of 5 required parts complete</span> required parts done
                  </p>
                  <p className="text-sm text-faint">Takes about a minute</p>
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-pill" aria-hidden="true">
                  <div
                    className="h-full rounded-full bg-blue-ink transition-[width] duration-700 ease-[var(--ease)]"
                    style={{ width: `${(doneCount / 5) * 100}%` }}
                  />
                </div>
              </div>

              {/* About you */}
              <fieldset className="space-y-4">
                <legend className="mb-4 text-lg font-semibold tracking-[-0.015em]">About you</legend>
                <div className="grid gap-4 md:grid-cols-2">
                  <TextField
                    id={`${idBase}-name`}
                    label="Your name"
                    autoComplete="name"
                    required
                    error={errors.name?.message}
                    {...register("name")}
                  />
                  <TextField
                    id={`${idBase}-email`}
                    label="Work email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    required
                    error={errors.email?.message}
                    {...register("email")}
                  />
                </div>
                <TextField
                  id={`${idBase}-phone`}
                  label="Phone / WhatsApp"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  prefix="+91"
                  hint="An Indian mobile number, like 98765 43210"
                  error={errors.phone?.message}
                  {...register("phone", {
                    onBlur: (e) => {
                      const formatted = formatIndianPhone(e.target.value.trim());
                      if (formatted !== e.target.value) setValue("phone", formatted, { shouldValidate: true });
                    },
                  })}
                />
              </fieldset>

              {/* Your consultancy */}
              <fieldset className="space-y-6">
                <legend className="mb-4 text-lg font-semibold tracking-[-0.015em]">Your consultancy</legend>
                <div className="grid gap-4 md:grid-cols-2">
                  <TextField
                    id={`${idBase}-consultancy`}
                    label="Consultancy name"
                    autoComplete="organization"
                    required
                    error={errors.consultancy?.message}
                    {...register("consultancy")}
                  />
                  <TextField
                    id={`${idBase}-city`}
                    label="City (optional)"
                    autoComplete="address-level2"
                    error={errors.city?.message}
                    {...register("city")}
                  />
                </div>
                <Choices
                  legend="How many clients do you serve?"
                  type="radio"
                  options={CLIENT_COUNT_OPTIONS}
                  idBase={`${idBase}-clients`}
                  {...register("clientCount")}
                />
                <Choices
                  legend="How many people on your team?"
                  type="radio"
                  options={TEAM_SIZE_OPTIONS}
                  idBase={`${idBase}-team`}
                  {...register("teamSize")}
                />
              </fieldset>

              {/* What to see */}
              <fieldset>
                <legend className="mb-1 text-lg font-semibold tracking-[-0.015em]">What would you like to see?</legend>
                <p className="mb-4 text-sm text-faint">Pick as many as you like. We will focus the walkthrough on them.</p>
                <Choices
                  legend="What would you like to see?"
                  hideLegend
                  type="checkbox"
                  options={INTEREST_OPTIONS}
                  idBase={`${idBase}-int`}
                  {...register("interests")}
                />
              </fieldset>

              {/* Message */}
              <div className="field">
                <textarea
                  id={`${idBase}-message`}
                  rows={4}
                  placeholder=" "
                  maxLength={1000}
                  aria-invalid={errors.message ? "true" : undefined}
                  aria-describedby={`${idBase}-message-note`}
                  className="field-input min-h-[120px] resize-y"
                  {...register("message")}
                />
                <label htmlFor={`${idBase}-message`} className="field-label">
                  Anything we should know? (optional)
                </label>
                <div id={`${idBase}-message-note`} aria-live="polite">
                  {errors.message?.message ? (
                    <p className="field-error">
                      <AlertCircle size={16} className="mt-0.5 flex-none" aria-hidden="true" />
                      {errors.message.message}
                    </p>
                  ) : (
                    messageLength > 800 && (
                      <p className="mt-1.5 pl-1 text-sm text-faint">{1000 - messageLength} characters left</p>
                    )
                  )}
                </div>
              </div>

              {/* Honeypot: real people never see or reach this */}
              <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
                <label>
                  Leave this empty
                  <input type="text" tabIndex={-1} autoComplete="off" {...register("bm_trap")} />
                </label>
              </div>

              {/* Consent */}
              <div>
                <div className="flex items-start gap-3">
                  <input
                    id={`${idBase}-consent`}
                    type="checkbox"
                    aria-invalid={errors.consent ? "true" : undefined}
                    aria-describedby={errors.consent ? `${idBase}-consent-err` : undefined}
                    aria-required="true"
                    className="mt-1 h-6 w-6 flex-none cursor-pointer rounded-md border-[1.5px] border-ink/30 accent-[var(--blue-ink)]"
                    {...register("consent")}
                  />
                  <label htmlFor={`${idBase}-consent`} className="cursor-pointer text-[0.9375rem] leading-snug text-ink-2">
                    I agree that Banyanroot may contact me about this enquiry. See the{" "}
                    <Link href="/privacy" target="_blank" className="font-semibold text-blue-ink underline underline-offset-4">
                      privacy page<span className="sr-only"> (opens in a new tab)</span>
                    </Link>
                    .
                  </label>
                </div>
                <div id={`${idBase}-consent-err`} aria-live="polite">
                  {errors.consent?.message && (
                    <p className="field-error ml-9">
                      <AlertCircle size={16} className="mt-0.5 flex-none" aria-hidden="true" />
                      {errors.consent.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Messages and submit */}
              <div className="space-y-4">
                <div aria-live="assertive">
                  {(summary || formError) && (
                    <p
                      className="flex items-start gap-2 rounded-2xl border border-red-ink/30 bg-red-ink/5 px-4 py-3 text-[0.9375rem] font-medium text-red-ink"
                    >
                      <AlertCircle size={18} className="mt-0.5 flex-none" aria-hidden="true" />
                      {formError ?? summary}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-3 md:flex-row md:items-center">
                  <button
                    type="submit"
                    disabled={busy}
                    aria-busy={busy}
                    aria-label={
                      status === "submitting"
                        ? "Sending your enquiry"
                        : status === "ticking"
                          ? "Enquiry sent"
                          : "Book a walkthrough"
                    }
                    className="btn btn-primary-light relative h-14 overflow-hidden px-0 transition-[max-width,background-color,box-shadow] duration-500 ease-[var(--ease)] [--idle:100%] md:[--idle:320px]"
                    style={{ width: "100%", maxWidth: busy ? 56 : "var(--idle)", opacity: 1 }}
                  >
                    <span
                      className={`flex items-center gap-2 whitespace-nowrap px-8 transition-opacity duration-200 ${
                        busy ? "opacity-0" : "opacity-100"
                      }`}
                    >
                      Book a walkthrough
                      <ArrowRight size={18} aria-hidden="true" />
                    </span>
                    {status === "submitting" && (
                      <svg viewBox="0 0 40 40" className="spin absolute h-8 w-8" aria-hidden="true">
                        <circle cx="20" cy="20" r="15" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="4" />
                        <circle cx="20" cy="20" r="15" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeDasharray="28 100" />
                      </svg>
                    )}
                    {status === "ticking" && (
                      <svg viewBox="0 0 40 40" className="absolute h-8 w-8" aria-hidden="true">
                        <path d="M10 21l7 7 13-15" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" pathLength={1} className="draw" />
                      </svg>
                    )}
                  </button>
                  <p className="text-sm text-faint md:max-w-xs">{REPLY_PROMISE}</p>
                </div>
                <p className="sr-only" role="status">
                  {status === "submitting" ? "Sending your enquiry." : status === "ticking" ? "Your enquiry was sent." : ""}
                </p>
              </div>
            </m.form>
          )}
        </AnimatePresence>
      </div>
    </LazyMotion>
  );
}

/* ---------- Pieces ---------- */

type TextFieldProps = React.ComponentPropsWithRef<"input"> & {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  prefix?: string;
};

function TextField({ id, label, error, hint, prefix, required, ...rest }: TextFieldProps) {
  const errId = `${id}-err`;
  const hintId = `${id}-hint`;
  return (
    <div>
      <div className="field">
        <input
          id={id}
          placeholder=" "
          aria-required={required || undefined}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={[error ? errId : null, hint ? hintId : null].filter(Boolean).join(" ") || undefined}
          className={`field-input ${prefix ? "has-prefix" : ""}`}
          {...rest}
        />
        <label htmlFor={id} className="field-label">
          {label}
          {required && <span aria-hidden="true"> *</span>}
        </label>
        {prefix && <span className="field-prefix" aria-hidden="true">{prefix}</span>}
      </div>
      <div id={errId} aria-live="polite">
        {error && (
          <p className="field-error">
            <AlertCircle size={16} className="mt-0.5 flex-none" aria-hidden="true" />
            {error}
          </p>
        )}
      </div>
      {hint && !error && (
        <p id={hintId} className="mt-1.5 pl-1 text-sm text-faint">
          {hint}
        </p>
      )}
    </div>
  );
}

type ChoicesProps = React.ComponentPropsWithRef<"input"> & {
  legend: string;
  hideLegend?: boolean;
  type: "radio" | "checkbox";
  options: readonly string[];
  idBase: string;
};

/** Pill-shaped radio or checkbox group. React Hook Form's register() ref is shared by every input. */
const Choices = ({ ref, legend, hideLegend, type, options, idBase, ...rest }: ChoicesProps) => (
  <fieldset>
    <legend className={hideLegend ? "sr-only" : "mb-3 text-[0.9375rem] font-semibold"}>{legend}</legend>
    <div className="flex flex-wrap gap-2.5">
      {options.map((opt, i) => (
        <label key={opt} className="relative cursor-pointer">
          <input
            ref={ref}
            type={type}
            value={opt}
            id={`${idBase}-${i}`}
            className="peer sr-only"
            {...rest}
          />
          <span className="choice">
            <Check size={16} aria-hidden="true" />
            {opt}
          </span>
        </label>
      ))}
    </div>
  </fieldset>
);
