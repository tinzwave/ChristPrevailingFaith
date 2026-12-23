import { church, services, whatsappLink, mapsLink, mapsEmbed } from "@/lib/church";
import { Arrow, ClockIcon, PhoneIcon, PinIcon } from "./Icons";

export default function VisitSection({ heading = true }: { heading?: boolean }) {
  return (
    <section id="visit" className="section visit">
      <div className="container">
        {heading && (
          <div className="section-head" data-reveal>
            <p className="eyebrow eyebrow--gold">Plan your visit</p>
            <h2 className="h2 h2--light">
              There&apos;s a seat with <em>your name</em> on it.
            </h2>
          </div>
        )}

        <div className="visit__grid">
          <div className="visit__info" data-reveal>
            <div className="info-block">
              <span className="info-block__icon">
                <PinIcon />
              </span>
              <div>
                <h3>Address</h3>
                <p>
                  {church.address.street}
                  <br />
                  {church.address.city}, {church.address.state}
                </p>
                <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="link link--light">
                  Get directions <Arrow />
                </a>
              </div>
            </div>

            <div className="info-block">
              <span className="info-block__icon">
                <ClockIcon />
              </span>
              <div>
                <h3>Service times</h3>
                <ul className="times">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <span>{s.day}</span>
                      <span className="times__title">{s.title}</span>
                      <b>{s.time}</b>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="info-block">
              <span className="info-block__icon">
                <PhoneIcon />
              </span>
              <div>
                <h3>Call or WhatsApp</h3>
                <p>
                  <a href={`tel:${church.phoneIntl}`} className="phone">
                    {church.phoneDisplay}
                  </a>
                </p>
                <a
                  href={whatsappLink("Shalom! I'd like to visit Christ Prevailing Faith Church.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link link--light"
                >
                  Chat on WhatsApp <Arrow />
                </a>
              </div>
            </div>
          </div>

          <div className="visit__map" data-reveal>
            <iframe
              title="Map showing Christ Prevailing Faith Church, 20 Willie Street, off Deco Road, Warri"
              src={mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
