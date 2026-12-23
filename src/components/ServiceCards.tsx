import Image from "next/image";
import { services } from "@/lib/church";
import { Arrow, ClockIcon } from "./Icons";

export default function ServiceCards() {
  return (
    <div className="service-grid">
      {services.map((s, i) => (
        <article key={s.slug} id={s.slug} className="service-card" data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
          <div className="service-card__img">
            <Image src={s.image} alt={s.imageAlt} fill sizes="(max-width: 900px) 90vw, 30vw" />
            <span className="service-card__day">{s.day}</span>
          </div>
          <div className="service-card__body">
            <p className="service-card__time">
              <ClockIcon /> {s.time} <span>prompt</span>
            </p>
            <h3>{s.title}</h3>
            <p>{s.blurb}</p>
            <a className="link" href={`/calendar/${s.slug}.ics`} download>
              Add to my calendar <Arrow />
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}
