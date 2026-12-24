import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Statements from "@/components/Statements";
import ApostleNote from "@/components/ApostleNote";
import PartnerCta from "@/components/PartnerCta";
import { Arrow, BookIcon, CupIcon, FlameIcon, GlobeIcon, HeartIcon, UsersIcon } from "@/components/Icons";
import { church } from "@/lib/church";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "The story, vision, mission and mandate of Christ Prevailing Faith Church (Rulers International Chapel), Home of Riches & Royalty in Warri, Delta State.",
};

const values = [
  { icon: <BookIcon />, title: "The Word of Faith", text: "We preach the Scriptures without compromise, because faith comes by hearing, and hearing by the word of God." },
  { icon: <FlameIcon />, title: "The Power of the Holy Ghost", text: "We expect signs, wonders and miracles as the Holy Ghost confirms the word in every meeting." },
  { icon: <HeartIcon />, title: "Deliverance & Healing", text: "We stand against every oppression of the devil and believe in total freedom for spirit, soul and body." },
  { icon: <CupIcon />, title: "The Work of Christ", text: "Everything we have is through the finished work of the cross: salvation, righteousness and victory." },
  { icon: <GlobeIcon />, title: "Missions to the Nations", text: "We are raising an army to go to all nations with the gospel, evangelism and the work of Christ." },
  { icon: <UsersIcon />, title: "A Royal Family", text: "We are a family of kings and priests unto God, honouring one another and growing together." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About"
        eyebrow="Our story"
        title={
          <>
            Home of <em>riches</em> &amp; royalty.
          </>
        }
        lead="Christ Prevailing Faith Church, also known as Rulers International Chapel, is a Spirit-filled family in Warri, Delta State, carrying a God-given mandate to transform destinies."
        image="/img/crusade-crowd.jpg"
        imageAlt="A large congregation worshipping together with hands raised"
      />

      {/* Story */}
      <section className="section">
        <div className="container split">
          <div data-reveal>
            <p className="eyebrow">Who we are</p>
            <h2 className="h2">
              A church where faith <em>prevails.</em>
            </h2>
          </div>
          <div className="prose" data-reveal>
            <p className="lead">
              Our name says what we believe: when Christ is lifted and faith is released, every oppression of the devil
              must bow. We are a people of the word, of prayer and of the power of the Holy Ghost.
            </p>
            <p>
              As <strong>Rulers International Chapel</strong>, we are raising believers who know who they are in Christ:
              kings and priests unto God, made to reign in life. As the <strong>Home of Riches &amp; Royalty</strong>,
              we believe God&apos;s plan is for His children to prosper in spirit, soul and body, and to carry His
              glory into every sphere of life.
            </p>
            <p>
              Under the leadership of {church.apostle}, the church gathers every Sunday, Wednesday and Friday for worship,
              the word, the Holy Communion, and anointed prayer and deliverance.
            </p>
          </div>
        </div>
      </section>

      {/* Emblem */}
      <section className="section emblem">
        <div className="container emblem__grid">
          <div className="emblem__media" data-reveal>
            <video
              src="/video/brand.mp4"
              poster="/img/logo.jpeg"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Animated reveal of the Christ Prevailing Faith Church emblem"
            />
          </div>
          <div data-reveal>
            <p className="eyebrow eyebrow--gold">Our emblem</p>
            <h2 className="h2 h2--light">
              Every symbol <em>tells our story.</em>
            </h2>
            <ul className="symbols">
              <li>
                <b>The Crown</b>
                <span>The royal destiny of every believer, made kings and priests unto God.</span>
              </li>
              <li>
                <b>The Open Bible</b>
                <span>The word of faith, the foundation of everything we preach and practise.</span>
              </li>
              <li>
                <b>The Globe</b>
                <span>Our mandate to go to all nations, ruling and leading them to the eternal life of heaven.</span>
              </li>
              <li>
                <b>The Stars</b>
                <span>Lives that shine as lights in the world through the power of the Holy Ghost.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Vision / Mission / Mandate */}
      <section id="vision" className="section">
        <div className="container vision__grid">
          <div className="vision__intro" data-reveal>
            <p className="eyebrow">What we stand for</p>
            <h2 className="h2">
              Called to rule. <em>Sent to transform.</em>
            </h2>
            <p className="lead">
              Everything we do flows from one God-given assignment: to see every oppression of the devil turned into a
              royal destiny.
            </p>
            <div className="vision__photo">
              <Image src="/img/women-worship.jpg" alt="Women worshipping with lifted hands at an outdoor service" fill sizes="(max-width: 900px) 90vw, 40vw" />
            </div>
          </div>
          <div data-reveal>
            <Statements />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section services">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow eyebrow--gold">Our values</p>
            <h2 className="h2">
              What you will find <em>in this house.</em>
            </h2>
          </div>
          <div className="values">
            {values.map((v, i) => (
              <div className="value" key={v.title} data-reveal style={{ transitionDelay: `${(i % 3) * 80}ms` }}>
                <span className="value__icon">{v.icon}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
          <div className="center-actions" data-reveal>
            <Link href="/services" className="btn btn--dark">
              See our services <Arrow />
            </Link>
            <Link href="/apostle" className="btn btn--outline">
              Meet the Apostle
            </Link>
          </div>
        </div>
      </section>

      <ApostleNote />

      <PartnerCta />
    </>
  );
}
