import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import { Arrow, GlobeIcon, HeartIcon, BookIcon, WhatsAppIcon, PhoneIcon } from "@/components/Icons";
import { church, whatsappLink } from "@/lib/church";

export const metadata: Metadata = {
  title: "Give & Partner",
  description:
    "Partner with Christ Prevailing Faith Church (Rulers International Chapel) through your tithes, offerings and seeds for missions, evangelism and transformed lives.",
};

const ways = [
  { icon: <BookIcon />, title: "Tithes & Offerings", text: "Honour the Lord with your substance and the firstfruits of all your increase." },
  { icon: <GlobeIcon />, title: "Missions & Evangelism", text: "Help send the gospel to all nations and reach souls with the word of faith." },
  { icon: <HeartIcon />, title: "Ministry Partnership", text: "Stand with the Apostle and the vision through regular monthly partnership." },
];

export default function GivePage() {
  return (
    <>
      <PageHero
        crumb="Give"
        eyebrow="Partner with the vision"
        title={
          <>
            Sow into a <em>royal</em> assignment.
          </>
        }
        lead="Your giving advances the gospel, supports the work of the ministry and helps transform lives across Warri and the nations."
        image="/img/worshipper-hands.jpg"
        imageAlt="A worshipper lifting hands during a service"
      />

      <section className="section">
        <div className="container split">
          <div data-reveal>
            <p className="eyebrow">Why we give</p>
            <h2 className="h2">
              Every seed <em>speaks.</em>
            </h2>
          </div>
          <div className="prose" data-reveal>
            <blockquote className="mandate mandate--dark">
              <p>
                “Every man according as he purposeth in his heart, so let him give; not grudgingly, or of necessity: for
                God loveth a cheerful giver.”
              </p>
              <footer>2 Corinthians 9:7</footer>
            </blockquote>
            <p>
              Giving is an act of worship and a covenant of partnership. When you give, you take part in every soul saved,
              every life delivered and every destiny transformed through this ministry.
            </p>
          </div>
        </div>
      </section>

      <section className="section services">
        <div className="container">
          <div className="values values--3">
            {ways.map((w, i) => (
              <div className="value" key={w.title} data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
                <span className="value__icon">{w.icon}</span>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container give-card" data-reveal>
          <div className="give-card__img">
            <Image src="/img/man-worship-white.jpg" alt="A man worshipping with uplifted hands" fill sizes="(max-width: 900px) 90vw, 40vw" />
          </div>
          <div className="give-card__body">
            <p className="eyebrow eyebrow--gold">How to give</p>
            <h2 className="h2 h2--light">
              Request our <em>giving details.</em>
            </h2>
            <p>
              You can give in person during any service. For transfers and monthly partnership, send us a message and the
              church will share the official account details with you directly.
            </p>
            <div className="apostle__actions">
              <a
                href={whatsappLink("Shalom! I would like to give / partner with the ministry. Please send me the giving details.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--gold"
              >
                <WhatsAppIcon /> Get giving details <Arrow />
              </a>
              <a href={`tel:${church.phoneIntl}`} className="btn btn--ghost">
                <PhoneIcon /> {church.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
