import type { SiteCopy } from "../content";
import {
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  RESUME_FILE,
  RESUME_URL,
} from "../content/contact";
import { ContactForm } from "./ContactForm";

export function Contact({ copy }: { copy: SiteCopy }) {
  const { contact } = copy;

  return (
    <section className="contact" id="contact">
      <div className="contact__main">
        <h2 className="title">{contact.title}</h2>
        <p className="contact__lead">{contact.lead}</p>
        <a className="contact__email" href={`mailto:${EMAIL}`}>
          {EMAIL}
        </a>
        <ul className="contact__links">
          <li>
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={GITHUB_URL} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </li>
          <li>
            <a href={RESUME_URL} download={RESUME_FILE}>
              {contact.resume}
            </a>
          </li>
        </ul>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="contact__sketch"
          src="/desenho/kaiky-rascunho.webp"
          alt={contact.sketchAlt}
          width={1400}
          height={1123}
          loading="lazy"
        />
      </div>
      <ContactForm copy={contact} />
    </section>
  );
}
