import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ApostleNote from "@/components/ApostleNote";
import PageHero from "@/components/PageHero";
import ServiceCards from "@/components/ServiceCards";
import NextService from "@/components/NextService";
import VisitSection from "@/components/VisitSection";
import { Arrow } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Sunday Signs & Wonders Service 8:00 AM, Wednesday Holy Communion 5:00 PM, Friday Anointing Prayer & Deliverance 9:00 AM at Christ Prevailing Faith Church, Warri.",
};

const expect = [
  { n: "01", title: "A warm welcome", text: "Our ushers will meet you at the door and help you find a seat. Come as you are. You are family here." },
  { n: "02", title: "Spirit-filled praise", text: "We lift our voices in joyful, heartfelt praise and worship as we welcome the presence of God." },
  { n: "03", title: "The word of faith", text: "The Apostle ministers the word with power and clarity, and it is practical for everyday life." },
  { n: "04", title: "Prayer & ministration", text: "We pray for the sick, the oppressed and those in need, and expect the Holy Ghost to move." },
];

const faqs = [
  {
    q: "What time should I arrive?",
    a: "Every service starts prompt: Sunday at 8:00 AM, Wednesday at 5:00 PM and Friday at 9:00 AM. We recommend arriving 10 to 15 minutes early.",
  },
  {
    q: "What should I wear?",
    a: "Come as you are. You will see people dressed in their Sunday best and others in simple, decent clothing. What matters is your heart.",
  },
  {
    q: "Where is the church located?",
    a: "We are at No. 20 Willie Street, off Deco Road, Warri, Delta State. Use the map at the bottom of this page for directions.",
  },
  {
    q: "Can I receive prayer or counselling?",
    a: "Yes. You can receive prayer after any service, or send a request through our prayer page and the team will reach out to you.",
  },
  {
    q: "I need special prayer and deliverance. Which service should I attend?",
    a: "Our Friday Anointing, Prayer & Deliverance Service at 9:00 AM is set apart for fervent prayer and ministration, and you are welcome at every service.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumb="Services"
        eyebrow="Weekly gatherings"
        title={
          <>
            Come and <em>encounter</em> God.
          </>
        }
        lead="Three times every week we gather for praise, the word, the Holy Communion and anointed prayer. There's a seat with your name on it."
        image="/img/woman-hands-raised.jpg"
        imageAlt="A woman lifting both hands in worship during a service"
        position="center 30%"
      />

      <section className="next-band">
        <div className="container">
          <NextService />
        </div>
      </section>

      <section className="section services">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow eyebrow--gold">Service times</p>
            <h2 className="h2">
              Three meetings. <em>One encounter.</em>
            </h2>
            <p className="section-head__sub">
              Tap &ldquo;Add to my calendar&rdquo; on any service to get a weekly reminder on your phone.
            </p>
          </div>
          <ServiceCards />
        </div>
      </section>

      <section className="section">
        <div className="container split split--top">
          <div data-reveal>
            <p className="eyebrow">Your first visit</p>
            <h2 className="h2">
              What to <em>expect.</em>
            </h2>
            <div className="expect__photo">
              <Image src="/img/worship-leader.jpg" alt="A worship leader singing into a microphone" fill sizes="(max-width: 900px) 90vw, 40vw" />
            </div>
          </div>
          <ol className="steps" data-reveal>
            {expect.map((e) => (
              <li key={e.n}>
                <span className="steps__n">{e.n}</span>
                <div>
                  <h3>{e.title}</h3>
                  <p>{e.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ApostleNote />

      <section className="section services">
        <div className="container faq-wrap">
          <div data-reveal>
            <p className="eyebrow eyebrow--gold">Questions</p>
            <h2 className="h2">
              Good to <em>know.</em>
            </h2>
            <p className="section-head__sub">Still have a question? We&apos;d love to hear from you.</p>
            <Link href="/contact" className="link section-link">
              Contact us <Arrow />
            </Link>
          </div>
          <div className="faq" data-reveal>
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <VisitSection />
    </>
  );
}
