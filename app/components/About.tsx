import type { SiteCopy } from "../content";
import { StickerBoard } from "./StickerBoard";

export function About({ copy }: { copy: SiteCopy }) {
  const { about } = copy;

  return (
    <section className="about" id="about">
      <div className="about__intro">
        <div className="about__text">
          <h2 className="title">{about.title}</h2>
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <StickerBoard hint={about.stickersHint} stickers={about.stickers} />
      </div>
      <h3 className="about__services-title">{about.servicesTitle}</h3>
      <ul className="services">
        {about.services.map((service) => (
          <li key={service.title}>
            <h4>{service.title}</h4>
            <p>{service.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
