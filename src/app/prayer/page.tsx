import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import PrayerForm from "@/components/PrayerForm";
import { church } from "@/lib/church";

export const metadata: Metadata = {
  title: "Prayer & Testimonies",
  description:
    "Send a prayer request or share your testimony with Apostle Afokeoghene Anthony Edwards and the prayer team at Christ Prevailing Faith Church, Warri.",
};

const promises = [
  { text: "Call unto me, and I will answer thee, and shew thee great and mighty things, which thou knowest not.", ref: "Jeremiah 33:3" },
  { text: "And it shall come to pass in that day, that his burden shall be taken away from off thy shoulder, and his yoke from off thy neck, and the yoke shall be destroyed because of the anointing.", ref: "Isaiah 10:27" },
  { text: "If the Son therefore shall make you free, ye shall be free indeed.", ref: "John 8:36" },
];

export default function PrayerPage() {
  return (
    <>
      <PageHero
        crumb="Prayer"
        eyebrow="We are standing with you"
        title={
          <>
            No case is <em>too hard</em> for God.
          </>
        }
        lead="Send your prayer request, ask for counselling or share what the Lord has done. The Apostle and the prayer team will stand in agreement with you."
        image="/img/young-woman-praying.jpg"
        imageAlt="A young woman with eyes closed, praying fervently"
        position="center 35%"
      />

      <section id="testimony" className="section prayer">
        <div className="container prayer__grid">
          <div className="prayer__media" data-reveal>
            <Image src="/img/apostle-edwards.jpg" alt={`Portrait of ${church.apostle}`} fill sizes="(max-width: 900px) 90vw, 42vw" />
            <div className="prayer__quote">
              <p>“The effectual fervent prayer of a righteous man availeth much.”</p>
              <span>James 5:16</span>
            </div>
          </div>
          <div className="prayer__copy" data-reveal>
            <p className="eyebrow eyebrow--gold">Prayer request &amp; testimony</p>
            <h2 className="h2">
              Tell us how we can <em>stand with you.</em>
            </h2>
            <p className="lead">
              Choose what you&apos;d like to share and write as much or as little as you want. It is kept in confidence.
            </p>
            <PrayerForm />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow">Stand on the word</p>
            <h2 className="h2">
              Promises to <em>pray with.</em>
            </h2>
          </div>
          <div className="promises">
            {promises.map((p, i) => (
              <blockquote key={p.ref} className="promise" data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
                <p>“{p.text}”</p>
                <cite>{p.ref}</cite>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="section apostle">
        <div className="container split" data-reveal>
          <div>
            <p className="eyebrow eyebrow--gold">Every Friday · 9:00 AM</p>
            <h2 className="h2 h2--light">
              Anointing, Prayer &amp; <em>Deliverance.</em>
            </h2>
          </div>
          <div>
            <p className="apostle__text">
              Come and be prayed for in person. Our Friday morning service is a set-apart time of fervent prayer and the
              anointing that breaks every yoke.
            </p>
            <p className="apostle__text" style={{ marginTop: 16 }}>
              No. 20 Willie Street, off Deco Road, Warri, Delta State.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
