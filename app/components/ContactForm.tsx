"use client";

import { useState } from "react";
import type { FormEvent, MouseEvent } from "react";
import { Check, Copy, Send } from "lucide-react";

import type { SiteCopy } from "../content";
import { EMAIL } from "../content/contact";

type FormCopy = SiteCopy["contact"];

type CopyStatus = "idle" | "copied" | "failed";

const COPY_FEEDBACK_MS = 2400;

function readMessage(form: HTMLFormElement, copy: FormCopy) {
  const data = new FormData(form);
  return {
    subject: String(data.get("subject")),
    body: [
      `${copy.name}: ${data.get("name")}`,
      `${copy.email}: ${data.get("email")}`,
      "",
      data.get("message"),
    ].join("\n"),
  };
}

export function ContactForm({ copy }: { copy: FormCopy }) {
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");
  const copyLabels: Record<CopyStatus, string> = {
    idle: copy.copy,
    copied: copy.copied,
    failed: copy.copyFailed,
  };

  function openEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const { subject, body } = readMessage(event.currentTarget, copy);
    const query = `subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = `mailto:${EMAIL}?${query}`;
  }

  async function copyMessage(event: MouseEvent<HTMLButtonElement>) {
    const { form } = event.currentTarget;
    if (!form?.reportValidity()) return;

    const { subject, body } = readMessage(form, copy);
    try {
      await navigator.clipboard.writeText(`${EMAIL}\n${subject}\n\n${body}`);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
    window.setTimeout(() => setCopyStatus("idle"), COPY_FEEDBACK_MS);
  }

  return (
    <form className="contact-form" onSubmit={openEmail}>
      <label>
        {copy.name}
        <input
          name="name"
          autoComplete="name"
          required
          placeholder={copy.namePlaceholder}
        />
      </label>
      <label>
        {copy.email}
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder={copy.emailPlaceholder}
        />
      </label>
      <label>
        {copy.subject}
        <input
          name="subject"
          autoComplete="off"
          required
          placeholder={copy.subjectPlaceholder}
        />
      </label>
      <label>
        {copy.message}
        <textarea
          name="message"
          required
          rows={5}
          placeholder={copy.messagePlaceholder}
        />
      </label>
      <div className="contact-form__actions">
        <button className="button button--solid" type="submit">
          {copy.send}
          <Send aria-hidden="true" />
        </button>
        <button className="button" type="button" onClick={copyMessage}>
          <span aria-live="polite">{copyLabels[copyStatus]}</span>
          {copyStatus === "copied" ? (
            <Check aria-hidden="true" />
          ) : (
            <Copy aria-hidden="true" />
          )}
        </button>
      </div>
      <p className="contact-form__privacy">{copy.privacy}</p>
    </form>
  );
}
