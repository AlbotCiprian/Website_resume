"use client";

import { Loader2, Send } from "lucide-react";
import { useCallback, useId, useState } from "react";
import { toast } from "sonner";

import { useI18n } from "@/components/providers/language-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type FormState = {
  name: string;
  email: string;
  message: string;
  website: string;
};

declare global {
  interface Window {
    grecaptcha?: {
      ready: (callback: () => void) => void;
      execute: (siteKey: string, options: { action: string }) => Promise<string>;
      enterprise?: {
        ready: (callback: () => void) => void;
        execute: (siteKey: string, options: { action: string }) => Promise<string>;
      };
    };
  }
}

const initialState: FormState = {
  name: "",
  email: "",
  message: "",
  website: "",
};

const recaptchaSiteKey = process.env.NEXT_PUBLIC_RECAPTCHA_V3_SITE_KEY ?? "";
const recaptchaUseEnterprise = process.env.NEXT_PUBLIC_RECAPTCHA_USE_ENTERPRISE === "true";
const recaptchaAction = "contact_form_submit";

function loadRecaptchaScript({
  onLoad,
  onError,
}: {
  onLoad: () => void;
  onError: () => void;
}) {
  if (!recaptchaSiteKey || typeof window === "undefined") {
    return;
  }

  const existing = document.querySelector<HTMLScriptElement>("script[data-recaptcha='v3']");
  if (existing) {
    if (window.grecaptcha) {
      onLoad();
      return;
    }
    existing.addEventListener("load", onLoad, { once: true });
    existing.addEventListener("error", onError, { once: true });
    return;
  }

  const script = document.createElement("script");
  script.src = `https://www.google.com/recaptcha/${recaptchaUseEnterprise ? "enterprise.js" : "api.js"}?render=${recaptchaSiteKey}`;
  script.async = true;
  script.defer = true;
  script.dataset.recaptcha = "v3";
  script.addEventListener("load", onLoad, { once: true });
  script.addEventListener("error", onError, { once: true });
  document.head.appendChild(script);
}

/**
 * Loads reCAPTCHA once, on demand. The script is ~360 KB transfer / ~860 KB
 * JS and sets a third-party cookie, so it is only requested when the visitor
 * starts using the form (first focus) — or at submit time at the latest.
 */
let recaptchaPromise: Promise<void> | null = null;

function loadRecaptchaOnce(): Promise<void> {
  if (!recaptchaSiteKey || typeof window === "undefined") {
    return Promise.resolve();
  }
  if (!recaptchaPromise) {
    recaptchaPromise = new Promise<void>((resolve, reject) => {
      loadRecaptchaScript({
        onLoad: () => resolve(),
        onError: () => {
          recaptchaPromise = null;
          reject(new Error("recaptcha-blocked"));
        },
      });
    });
  }
  return recaptchaPromise;
}

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const id = window.setTimeout(() => reject(new Error("timeout")), ms);
    promise.then(
      (value) => {
        window.clearTimeout(id);
        resolve(value);
      },
      (error) => {
        window.clearTimeout(id);
        reject(error);
      },
    );
  });
}

type FormErrorKey =
  | "nameInvalid"
  | "emailInvalid"
  | "messageInvalid"
  | "rateLimited"
  | "securityFailed"
  | "serviceUnavailable"
  | "disableAdblock"
  | "recaptchaLoading"
  | "failed";

type FieldName = "name" | "email" | "message";
type FieldErrors = Partial<Record<FieldName, FormErrorKey>>;

/** Thrown inside the submit flow; carries a dictionary key, not text. */
class ContactError extends Error {
  constructor(readonly key: FormErrorKey) {
    super(key);
  }
}

/** Same rules as `app/api/contact/route.ts`. */
function validate(form: FormState): FieldErrors {
  const errors: FieldErrors = {};
  const name = form.name.trim();
  const email = form.email.trim();
  const message = form.message.trim();
  if (name.length < 2 || name.length > 80) errors.name = "nameInvalid";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160) errors.email = "emailInvalid";
  if (message.length < 20 || message.length > 2000) errors.message = "messageInvalid";
  return errors;
}

/** Server result code → field error or form-level error. */
const serverCodes: Record<string, { field?: FieldName; key: FormErrorKey }> = {
  invalid_name: { field: "name", key: "nameInvalid" },
  invalid_email: { field: "email", key: "emailInvalid" },
  invalid_message: { field: "message", key: "messageInvalid" },
  rate_limited: { key: "rateLimited" },
  security_failed: { key: "securityFailed" },
  send_failed: { key: "serviceUnavailable" },
  invalid_payload: { key: "failed" },
};

async function createRecaptchaToken(scriptBlocked: boolean): Promise<string> {
  if (!recaptchaSiteKey) {
    throw new ContactError("serviceUnavailable");
  }
  if (scriptBlocked) {
    throw new ContactError("disableAdblock");
  }
  if (typeof window === "undefined" || !window.grecaptcha) {
    throw new ContactError("recaptchaLoading");
  }

  const ready = recaptchaUseEnterprise
    ? window.grecaptcha.enterprise?.ready ?? window.grecaptcha.ready
    : window.grecaptcha.ready;

  if (typeof ready !== "function") {
    throw new ContactError("disableAdblock");
  }

  return new Promise<string>((resolve, reject) => {
    ready(async () => {
      try {
        const execute = recaptchaUseEnterprise
          ? window.grecaptcha?.enterprise?.execute
          : window.grecaptcha?.execute;

        if (!execute) {
          reject(new ContactError("disableAdblock"));
          return;
        }

        const token = await execute(recaptchaSiteKey, { action: recaptchaAction });
        resolve(token);
      } catch {
        reject(new ContactError("securityFailed"));
      }
    });
  });
}

/**
 * ContactForm — retro terminal-styled form with accessible labels.
 *
 * Each field has a real `<label>` (visible mono caption above the input).
 * Errors are shown inline, in the current language, and tied to their
 * input with `aria-invalid` + `aria-describedby`; focus moves to the first
 * invalid field. Errors are stored as dictionary keys, so switching EN/RO
 * re-renders them. The honeypot is hidden from users and assistive tech.
 */
export function ContactForm() {
  const { dictionary } = useI18n();
  const [form, setForm] = useState<FormState>(initialState);
  const [isSubmitting, setSubmitting] = useState(false);
  const [recaptchaScriptBlocked, setRecaptchaScriptBlocked] = useState(false);
  const [attempted, setAttempted] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<FormErrorKey | null>(null);

  // First interaction with the form starts loading reCAPTCHA in the background.
  const warmUpRecaptcha = useCallback(() => {
    loadRecaptchaOnce().catch(() => setRecaptchaScriptBlocked(true));
  }, []);

  const nameId = useId();
  const emailId = useId();
  const messageId = useId();
  const formErrorId = useId();
  const fieldIds: Record<FieldName, string> = { name: nameId, email: emailId, message: messageId };

  function update(field: FieldName, value: string) {
    const next = { ...form, [field]: value };
    setForm(next);
    // After the first submit, errors follow the input as it is corrected.
    if (attempted) setFieldErrors(validate(next));
  }

  function focusFirstInvalid(errors: FieldErrors) {
    const first = (["name", "email", "message"] as const).find((field) => errors[field]);
    if (first) document.getElementById(fieldIds[first])?.focus();
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAttempted(true);
    setFormError(null);

    const errors = validate(form);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      focusFirstInvalid(errors);
      return;
    }

    setSubmitting(true);
    try {
      let scriptBlocked = recaptchaScriptBlocked;
      try {
        await withTimeout(loadRecaptchaOnce(), 6000);
      } catch {
        scriptBlocked = true;
        setRecaptchaScriptBlocked(true);
      }

      const recaptchaToken = await createRecaptchaToken(scriptBlocked);

      let response: Response;
      try {
        response = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...form, recaptchaToken }),
        });
      } catch {
        throw new ContactError("failed");
      }

      const data = (await response.json().catch(() => ({}))) as { code?: string };

      if (!response.ok) {
        const mapped = data.code ? serverCodes[data.code] : undefined;
        if (mapped?.field) {
          const serverErrors = { [mapped.field]: mapped.key } as FieldErrors;
          setFieldErrors(serverErrors);
          focusFirstInvalid(serverErrors);
          return;
        }
        throw new ContactError(mapped?.key ?? "failed");
      }

      toast.success(dictionary.contactForm.success);
      setForm(initialState);
      setAttempted(false);
      setFieldErrors({});
    } catch (error) {
      setFormError(error instanceof ContactError ? error.key : "failed");
    } finally {
      setSubmitting(false);
    }
  }

  const errorText = (key: FormErrorKey | undefined) => (key ? dictionary.contactForm[key] : undefined);

  return (
    <form
      onSubmit={handleSubmit}
      onFocus={warmUpRecaptcha}
      className="space-y-5"
      noValidate
      aria-describedby={formError ? formErrorId : undefined}
    >
      <div className="grid gap-5 md:grid-cols-2">
        <Field
          id={nameId}
          label={dictionary.contactForm.namePlaceholder}
          mono="param.name"
          error={errorText(fieldErrors.name)}
        >
          <Input
            id={nameId}
            required
            value={form.name}
            onChange={(event) => update("name", event.target.value)}
            maxLength={80}
            name="name"
            autoComplete="name"
            aria-invalid={fieldErrors.name ? true : undefined}
            aria-describedby={fieldErrors.name ? `${nameId}-error` : undefined}
          />
        </Field>

        <Field
          id={emailId}
          label={dictionary.contactForm.emailPlaceholder}
          mono="param.email"
          error={errorText(fieldErrors.email)}
        >
          <Input
            id={emailId}
            required
            type="email"
            value={form.email}
            onChange={(event) => update("email", event.target.value)}
            maxLength={160}
            name="email"
            autoComplete="email"
            aria-invalid={fieldErrors.email ? true : undefined}
            aria-describedby={fieldErrors.email ? `${emailId}-error` : undefined}
          />
        </Field>
      </div>

      {/* Honeypot — hidden from users and assistive tech, but available to bots */}
      <input
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        name="website"
        value={form.website}
        onChange={(event) => setForm((prev) => ({ ...prev, website: event.target.value }))}
        style={{ position: "absolute", left: "-10000px", width: 1, height: 1, opacity: 0 }}
      />

      <Field
        id={messageId}
        label={dictionary.contactForm.messagePlaceholder}
        mono="param.message"
        error={errorText(fieldErrors.message)}
      >
        <Textarea
          id={messageId}
          required
          maxLength={2000}
          name="message"
          value={form.message}
          onChange={(event) => update("message", event.target.value)}
          aria-invalid={fieldErrors.message ? true : undefined}
          aria-describedby={fieldErrors.message ? `${messageId}-error` : undefined}
        />
      </Field>

      {/* Form-level error (network, security check, rate limit, provider) */}
      <div id={formErrorId} role="alert" className="empty:hidden">
        {formError ? (
          <p className="mono rounded-sm border border-accent-critical/50 bg-accent-critical/10 px-3 py-2 text-[12.5px] leading-5 text-ink">
            <span aria-hidden className="text-accent-critical">! </span>
            {dictionary.contactForm[formError]}
          </p>
        ) : null}
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-sm bg-accent text-canvas hover:bg-accent-warning md:w-auto"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            {dictionary.contactForm.sending}
          </>
        ) : (
          <>
            <span className="mono mr-2 text-canvas/70">{">"}</span>
            <Send className="mr-2 h-4 w-4" />
            {dictionary.contactForm.send}
          </>
        )}
      </Button>
    </form>
  );
}

/**
 * Field — labelled mono caption above the input, inline error below it.
 * The error element's id is `${id}-error` (referenced by the input).
 */
function Field({
  id,
  label,
  mono,
  error,
  children,
}: {
  id: string;
  label: string;
  mono: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="mono flex items-center gap-2 text-[10.5px] tracking-[0.18em] text-ink-mono uppercase">
        <span aria-hidden className="text-ink-faint">{">"}</span>
        <span>{mono}</span>
        <span aria-hidden className="text-ink-faint">·</span>
        <span className="text-ink-soft">{label}</span>
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mono text-[12px] leading-5 text-accent-critical">
          <span aria-hidden>! </span>
          {error}
        </p>
      ) : null}
    </div>
  );
}
