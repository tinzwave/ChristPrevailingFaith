import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ApostleNote from "@/components/ApostleNote";
import VisitSection from "@/components/VisitSection";
import { PhoneIcon, WhatsAppIcon, PinIcon, Arrow } from "@/components/Icons";
import { church, mapsLink, whatsappLink } from "@/lib/church";

export const metadata: Metadata = {
  title: "Contact & Directions",
  description:
    "Visit Christ Prevailing Faith Church at No. 20 Willie Street, off Deco Road, Warri, Delta State. Call or WhatsApp 0806 766 0111.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumb="Contact"
        eyebrow="Plan your visit"
        title={
          <>
            We can&apos;t wait to <em>meet you.</em>
          </>
        }
        lead="Whether you are visiting for the first time, need prayer, or want to know more about the church, we are here for you."
        image="/img/joyful-worship.jpg"
        imageAlt="A congregation worshipping joyfully"
      />

      <section className="section">
        <div className="container">
          <div className="contact-cards">
            <a href={`tel:${church.phoneIntl}`} className="contact-card" data-reveal>
              <span className="value__icon">
                <PhoneIcon />
              </span>
              <h3>Call us</h3>
              <p>{church.phoneDisplay}</p>
              <span className="link">
                Tap to call <Arrow />
              </span>
            </a>
            <a href={whatsappLink("Shalom! I'd like to know more about Christ Prevailing Faith Church.")} target="_blank" rel="noopener noreferrer" className="contact-card" data-reveal style={{ transitionDelay: "90ms" }}>
              <span className="value__icon">
                <WhatsAppIcon />
              </span>
              <h3>WhatsApp</h3>
              <p>Chat with us any time</p>
              <span className="link">
                Start a chat <Arrow />
              </span>
            </a>
            <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="contact-card" data-reveal style={{ transitionDelay: "180ms" }}>
              <span className="value__icon">
                <PinIcon />
              </span>
              <h3>Visit us</h3>
              <p>
                {church.address.street}, {church.address.city}
              </p>
              <span className="link">
                Open in Google Maps <Arrow />
              </span>
            </a>
          </div>
        </div>
      </section>

      <ApostleNote />

      <VisitSection heading={false} />
    </>
  );
}
