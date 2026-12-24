import Image from "next/image";
import Link from "next/link";
import { Arrow, WhatsAppIcon } from "./Icons";
import { church, whatsappLink } from "@/lib/church";

export default function ApostleNote() {
  return (
    <section className="section apostle">
      <div className="container apostle__grid">
        <div className="apostle__portrait" data-reveal>
          <div className="arch">
            <Image src="/img/apostle-edwards.jpg" alt={`Portrait of ${church.apostle}`} fill sizes="(max-width: 900px) 80vw, 34vw" />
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
          <p className="apostle__text" style={{ marginTop: 24 }}>
            Senior Pastor and Visioner of {church.name}, sent to preach the word of faith and the work of Christ through
            the demonstration of the power of the Holy Ghost.
          </p>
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
              <WhatsAppIcon /> Message the Apostle
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
