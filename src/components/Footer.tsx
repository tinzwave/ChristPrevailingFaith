import Image from "next/image";
import Link from "next/link";
import { church, services, whatsappLink } from "@/lib/church";
import { Crown } from "./Icons";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Image src="/img/logo-160.png" alt="" width={72} height={72} />
          <div>
            <p className="footer__name">{church.name}</p>
            <p className="footer__aka">A.K.A {church.aka}</p>
          </div>
          <p className="footer__tagline">{church.tagline}</p>
        </div>
        <div>
          <h4>Explore</h4>
          <ul>
            <li><Link href="/about">About us</Link></li>
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/apostle">The Apostle</Link></li>
            <li><Link href="/give">Give</Link></li>
          </ul>
        </div>
        <div>
          <h4>Gatherings</h4>
          <ul>
            {services.map((s) => (
              <li key={s.slug}>
                {s.day}, {s.time}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Connect</h4>
          <ul>
            <li>
              <a href={`tel:${church.phoneIntl}`}>{church.phoneDisplay}</a>
            </li>
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </li>
            <li><Link href="/prayer">Prayer request</Link></li>
            <li><Link href="/contact">Directions</Link></li>
          </ul>
        </div>
      </div>
      <div className="container footer__base">
        <p>
          © 2026 {church.name}. {church.address.street}, {church.address.city}.
        </p>
        <p className="footer__motto">
          <Crown /> {church.motto}
        </p>
      </div>
    </footer>
  );
}
