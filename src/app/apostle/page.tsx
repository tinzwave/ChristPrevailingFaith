import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import { WhatsAppIcon, PhoneIcon } from "@/components/Icons";
import { church, statements, whatsappLink } from "@/lib/church";

export const metadata: Metadata = {
  title: "The Apostle",
  description:
    "Apostle Afokeoghene Anthony Edwards, Senior Pastor and Visioner of Christ Prevailing Faith Church (Rulers International Chapel), Warri.",
};

const flyers = [
  { src: "/img/flyers/vision.jpg", alt: "Official Vision Statement flyer of Christ Prevailing Faith Church", label: "Vision Statement" },
  { src: "/img/flyers/mission.jpg", alt: "Official Missions Statement flyer of Christ Prevailing Faith Church", label: "Missions Statement" },
  { src: "/img/flyers/mandate.jpg", alt: "Official Mandate Statement flyer of Christ Prevailing Faith Church", label: "Mandate Statement" },
];

export default function ApostlePage() {
  return (
    <>
      <PageHero
        crumb="The Apostle"
        eyebrow="Senior Pastor & Visioner"
        title={
          <>
            Apostle Afokeoghene <em>Anthony Edwards</em>
          </>
        }
        lead="A father in the faith, sent with a divine mandate to transform the oppression of the devil into royal destinies."
        image="/img/hands-raised.jpg"
        imageAlt="A congregation with hands raised in worship"
      />

      <section className="section apostle">
        <div className="container apostle__grid">
          <div className="apostle__portrait" data-reveal>
            <div className="arch">
              <Image src="/img/apostle-portrait.jpg" alt={`Portrait of ${church.apostle}`} fill sizes="(max-width: 900px) 80vw, 34vw" />
            </div>
            <div className="apostle__badge">
              <span>{church.apostleShort}</span>
            </div>
          </div>
          <div className="apostle__copy" data-reveal>
            <p className="eyebrow eyebrow--gold">The Divine Mandate</p>
            <blockquote className="mandate mandate--lg">
              <p>
                “God sent Afokeoghene Anthony Edwards to transform all the oppression of the devil by the preaching of the
                word of faith &amp; the work of Christ through the demonstration of the power of the Holy Ghost into their
                royal destinies.”
              </p>
            </blockquote>
            <p className="apostle__text">
              Apostle Afokeoghene Anthony Edwards is the Senior Pastor and Visioner of Christ Prevailing Faith Church, a.k.a.
              Rulers International Chapel, in Warri, Delta State. He carries a burden for the oppressed, and his ministry
              is marked by the preaching of the word of faith, the work of Christ and the demonstration of the power of
              the Holy Ghost.
            </p>
            <p className="apostle__text">
              Through the church, he is raising disciples and an army that will go to all nations with the gospel and lead
              lives and nations to the eternal life of heaven.
            </p>
            <div className="apostle__actions">
              <a
                href={whatsappLink("Shalom, Apostle. I would like to reach you.")}
                className="btn btn--gold"
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon /> Message the Apostle
              </a>
              <a href={`tel:${church.phoneIntl}`} className="btn btn--ghost">
                <PhoneIcon /> Call {church.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow">The assignment</p>
            <h2 className="h2">
              Vision, mission &amp; <em>mandate.</em>
            </h2>
          </div>
          <div className="assign">
            {statements.map((s, i) => (
              <article key={s.key} className="assign__card" data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
                <span className="assign__num">0{i + 1}</span>
                <p className="eyebrow eyebrow--gold">{s.label}</p>
                <h3>{s.heading}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section services">
        <div className="container">
          <div className="section-head section-head--split" data-reveal>
            <div>
              <p className="eyebrow eyebrow--gold">From the Apostle&apos;s desk</p>
              <h2 className="h2">
                Official <em>statements.</em>
              </h2>
            </div>
            <p className="section-head__sub">The founding statements of the ministry, as released by the Apostle.</p>
          </div>
          <div className="flyers">
            {flyers.map((f, i) => (
              <figure key={f.src} className="flyer" data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
                <div className="flyer__img">
                  <Image src={f.src} alt={f.alt} fill sizes="(max-width: 900px) 90vw, 30vw" />
                </div>
                <figcaption>{f.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
