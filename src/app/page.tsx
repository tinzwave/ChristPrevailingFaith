import Image from "next/image";
import Link from "next/link";
import NextService from "@/components/NextService";
import ServiceCards from "@/components/ServiceCards";
import VisitSection from "@/components/VisitSection";
import PartnerCta from "@/components/PartnerCta";
import { Arrow, Crown, WhatsAppIcon } from "@/components/Icons";
import { church, whatsappLink } from "@/lib/church";

const gallery = [
  { src: "/img/praise-hand-raised.jpg", alt: "A man lifting his hand in worship under stage lights", label: "Praise", cls: "g-tall" },
  { src: "/img/praise-woman.jpg", alt: "A woman singing passionately in a crowd of worshippers", label: "Worship", cls: "" },
  { src: "/img/laying-hands.jpg", alt: "Men laying hands on a brother and praying for him", label: "Blessing", cls: "" },
  { src: "/img/hands-raised.jpg", alt: "A congregation with hands raised in worship", label: "Signs & Wonders", cls: "g-wide" },
  { src: "/img/church-family.jpg", alt: "A family dressed for church standing together outside", label: "Family", cls: "" },
  { src: "/img/praying-hands.jpg", alt: "Hands clasped together in prayer", label: "Prayer", cls: "" },
  { src: "/img/mother-child.jpg", alt: "A mother holding her child close", label: "Generations", cls: "" },
];

export default function Home() {
  return (
    <>
      {/* ───────────────────────── HERO ───────────────────────── */}
      <section className="hero" aria-labelledby="hero-title">
        <video
          className="hero__video"
          src="/video/hero.mp4"
          poster="/video/hero-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
        <div className="hero__shade" />
        <div className="container hero__content">
          <p className="eyebrow eyebrow--light hero__eyebrow">
            <Crown /> {church.motto} · Warri, Delta State
          </p>
          <h1 id="hero-title" className="hero__title">
            Transforming <em>royal</em> destinies.
          </h1>
          <p className="hero__lead">
            Ruling nations to the eternal life of heaven, through the word of faith, the work of Christ and the
            demonstration of the power of the Holy Ghost.
          </p>
          <div className="hero__actions">
            <Link href="/services" className="btn btn--gold">
              Join us this Sunday <Arrow />
            </Link>
            <Link href="/about" className="btn btn--ghost">
              Discover our church
            </Link>
          </div>
        </div>
        <div className="container hero__bar">
          <NextService />
        </div>
      </section>

      {/* ───────────────────────── WELCOME ───────────────────────── */}
      <section className="section welcome">
        <div className="container welcome__grid">
          <div className="welcome__media" data-reveal>
            <div className="welcome__img welcome__img--main">
              <Image
                src="/img/worship-men.jpg"
                alt="Young men in suits worshipping with joy during a church service"
                fill
                sizes="(max-width: 900px) 90vw, 40vw"
              />
            </div>
            <div className="welcome__img welcome__img--accent">
              <Image
                src="/img/singing-couple.jpg"
                alt="A man and woman singing joyfully in church"
                fill
                sizes="(max-width: 900px) 45vw, 18vw"
              />
            </div>
            <div className="welcome__seal">
              <Image src="/img/logo-512.png" alt="Christ Prevailing Faith Church emblem" width={132} height={132} />
            </div>
          </div>

          <div className="welcome__copy" data-reveal>
            <p className="eyebrow">Welcome home</p>
            <h2 className="h2">
              A house where faith <em>prevails</em> and destinies are crowned.
            </h2>
            <p className="lead">
              Christ Prevailing Faith Church, also known as <strong>Rulers International Chapel</strong>, is a
              Spirit-filled family in the heart of Warri. We believe the oppression of the devil has an expiry date.
              Through the preaching of the word of faith and the demonstration of the power of the Holy Ghost, lives are
              lifted into their royal destinies.
            </p>
            <p>
              Whether you are searching for God for the first time, need a miracle, or are looking for a spiritual home,
              you are welcome here. Come as you are and leave transformed.
            </p>

            <ul className="pillars">
              <li>
                <span className="pillars__num">I</span>
                <div>
                  <h3>The Word of Faith</h3>
                  <p>Uncompromising, life-giving preaching of the Scriptures.</p>
                </div>
              </li>
              <li>
                <span className="pillars__num">II</span>
                <div>
                  <h3>The Work of Christ</h3>
                  <p>Salvation, healing and restoration through the finished work of the cross.</p>
                </div>
              </li>
              <li>
                <span className="pillars__num">III</span>
                <div>
                  <h3>The Power of the Holy Ghost</h3>
                  <p>Signs, wonders and deliverance that break every yoke.</p>
                </div>
              </li>
            </ul>
            <Link href="/about" className="link section-link">
              Read our story <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* ───────────────────────── SERVICES ───────────────────────── */}
      <section className="section services">
        <div className="container">
          <div className="section-head section-head--split" data-reveal>
            <div>
              <p className="eyebrow eyebrow--gold">Weekly gatherings</p>
              <h2 className="h2">
                Three meetings. <em>One encounter.</em>
              </h2>
            </div>
            <div>
              <p className="section-head__sub">
                Every service starts on time. Come early, take a seat and prepare your heart to meet with God.
              </p>
              <Link href="/services" className="link section-link">
                What to expect <Arrow />
              </Link>
            </div>
          </div>
          <ServiceCards />
        </div>
      </section>

      {/* ───────────────────────── APOSTLE ───────────────────────── */}
      <section className="section apostle">
        <div className="container apostle__grid">
          <div className="apostle__portrait" data-reveal>
            <div className="arch">
              <Image
                src="/img/apostle-portrait.jpg"
                alt={`Portrait of ${church.apostle}`}
                fill
                sizes="(max-width: 900px) 80vw, 34vw"
              />
            </div>
            <div className="apostle__badge">
              <span>Senior Pastor &amp; Visioner</span>
            </div>
          </div>

          <div className="apostle__copy" data-reveal>
            <p className="eyebrow eyebrow--gold">Meet the Apostle</p>
            <h2 className="h2 h2--light">
              Apostle Afokeoghene <em>Anthony Edwards</em>
            </h2>
            <blockquote className="mandate">
              <p>
                “God sent Afokeoghene Anthony Edwards to transform all the oppression of the devil by the preaching of
                the word of faith &amp; the work of Christ through the demonstration of the power of the Holy Ghost into
                their royal destinies.”
              </p>
              <footer>The Divine Mandate</footer>
            </blockquote>
            <div className="apostle__actions">
              <Link href="/apostle" className="btn btn--gold">
                About the Apostle <Arrow />
              </Link>
              <a
                href={whatsappLink("Shalom, Apostle. I would like to reach you.")}
                className="btn btn--ghost"
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon /> Message him
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────── SCRIPTURE BAND ───────────────────────── */}
      <section className="scripture" aria-label="Scripture">
        <video
          className="scripture__video"
          src="/video/praise.mp4"
          poster="/video/praise-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
        />
        <div className="scripture__shade" />
        <div className="container scripture__inner" data-reveal>
          <Crown />
          <blockquote>
            <p>
              “For whatsoever is born of God overcometh the world: and this is the victory that overcometh the world,
              even our faith.”
            </p>
            <cite>1 John 5:4</cite>
          </blockquote>
        </div>
      </section>

      {/* ───────────────────────── GALLERY ───────────────────────── */}
      <section className="section life">
        <div className="container">
          <div className="section-head section-head--split" data-reveal>
            <div>
              <p className="eyebrow">Life at Rulers Chapel</p>
              <h2 className="h2">
                Where heaven touches <em>Warri.</em>
              </h2>
            </div>
            <p className="section-head__sub">
              Praise that shakes the atmosphere, prayer that births miracles, and a family that feels like home.
            </p>
          </div>

          <div className="gallery">
            {gallery.map((g, i) => (
              <figure
                key={g.src}
                className={`gallery__item ${g.cls}`}
                data-reveal
                style={{ transitionDelay: `${(i % 3) * 80}ms` }}
              >
                <Image src={g.src} alt={g.alt} fill sizes="(max-width: 700px) 90vw, (max-width: 1100px) 45vw, 30vw" />
                <figcaption>{g.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── PRAYER STRIP ───────────────────────── */}
      <section className="section prayer">
        <div className="container prayer-strip" data-reveal>
          <div className="prayer-strip__img">
            <Image src="/img/man-praying.jpg" alt="A young man with eyes closed in prayer" fill sizes="(max-width: 900px) 90vw, 30vw" />
          </div>
          <div>
            <p className="eyebrow eyebrow--gold">We are standing with you</p>
            <h2 className="h2">
              Need prayer? <em>You are not alone.</em>
            </h2>
            <p className="lead prayer-strip__lead">
              No burden is too heavy and no case is too hard for God. Send your request and the Apostle and the prayer team
              will stand in agreement with you.
            </p>
            <div className="apostle__actions">
              <Link href="/prayer" className="btn btn--gold">
                Send a prayer request <Arrow />
              </Link>
              <Link href="/prayer#testimony" className="btn btn--outline">
                Share a testimony
              </Link>
            </div>
          </div>
        </div>
      </section>

      <VisitSection />
      <PartnerCta />
    </>
  );
}
