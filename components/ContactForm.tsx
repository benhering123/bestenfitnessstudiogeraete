"use client";

import { startTransition, useActionState } from "react";

// Formspree form that receives this site's enquiries.
// PENDING is a stand-in: the orchestrator fills in the real form ID.
const FORM_URL = "https://formspree.io/f/PENDING";

// Unicode domain in the subject line, so each lead shows its source site.
const SUBJECT_LINE = "Projektanfrage von bestenfitnessstudiogeräte.de";

type Outcome = "none" | "sent" | "error";

export type ContactFormText = {
  areaLabel: string;
  areaHint: string;
  openingLabel: string;
  openingHint: string;
  privacy: React.ReactNode;
  sent: string;
  error: string;
};

// The form data leaves the browser in this one request and is not kept anywhere on the site.
async function send(_previous: Outcome, data: FormData): Promise<Outcome> {
  const json: Record<string, FormDataEntryValue> = {};
  for (const [key, value] of data) json[key] = value;
  try {
    const res = await fetch(FORM_URL, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify(json),
    });
    return res.ok ? "sent" : "error";
  } catch {
    return "error";
  }
}

export default function ContactForm({ text }: { text: ContactFormText }) {
  const [outcome, action, pending] = useActionState(send, "none");

  if (outcome === "sent") {
    return (
      <p className="project-form__sent" role="status">
        {text.sent}
      </p>
    );
  }

  // Dispatching by hand instead of <form action> keeps the typed values in
  // place when sending fails; React resets a form after a form action.
  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    startTransition(() => action(data));
  }

  return (
    <form className="project-form" onSubmit={onSubmit}>
      <input type="hidden" name="_subject" value={SUBJECT_LINE} />

      <fieldset>
        <legend>Kontakt</legend>
        <p className="project-form__cell">
          <label htmlFor="pf-name">Name</label>
          <input id="pf-name" name="name" autoComplete="name" required />
        </p>
        <p className="project-form__cell">
          <label htmlFor="pf-firma">Unternehmen (optional)</label>
          <input id="pf-firma" name="unternehmen" autoComplete="organization" />
        </p>
        <p className="project-form__cell">
          <label htmlFor="pf-mail">E-Mail</label>
          <input id="pf-mail" name="email" type="email" autoComplete="email" required />
        </p>
        <p className="project-form__cell">
          <label htmlFor="pf-tel">Telefon</label>
          <input id="pf-tel" name="telefon" type="tel" autoComplete="tel" required />
        </p>
      </fieldset>

      <fieldset>
        <legend>Projekt</legend>
        <p className="project-form__cell">
          <label htmlFor="pf-area">{text.areaLabel} (optional)</label>
          <input id="pf-area" name="flaeche_m2" inputMode="numeric" aria-describedby="pf-area-hint" />
          <small id="pf-area-hint">{text.areaHint}</small>
        </p>
        <p className="project-form__cell">
          <label htmlFor="pf-open">{text.openingLabel} (optional)</label>
          <input id="pf-open" name="eroeffnung" aria-describedby="pf-open-hint" />
          <small id="pf-open-hint">{text.openingHint}</small>
        </p>
        <p className="project-form__cell project-form__cell--full">
          <label htmlFor="pf-msg">Ihr Vorhaben</label>
          <textarea id="pf-msg" name="nachricht" rows={6} required />
        </p>
      </fieldset>

      <p className="project-form__privacy">{text.privacy}</p>

      {outcome === "error" && (
        <p className="project-form__error" role="alert">
          {text.error}
        </p>
      )}

      <button type="submit" disabled={pending}>
        {pending ? "Wird übermittelt …" : "Anfrage übermitteln"}
      </button>
    </form>
  );
}
