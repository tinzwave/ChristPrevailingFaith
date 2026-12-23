import Link from "next/link";
import { Arrow } from "./Icons";

export default function PartnerCta() {
  return (
    <section className="cta">
      <video
        className="cta__video"
        src="/video/gospel-choir.mp4"
        poster="/video/gospel-choir-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
      />
      <div className="cta__shade" />
      <div className="container cta__inner" data-reveal>
        <p className="eyebrow eyebrow--light">Partner with the vision</p>
        <h2 className="h2 h2--light">
          Your seed is a part of <em>a royal assignment.</em>
        </h2>
        <p>
          Support the work of the ministry: missions, evangelism and the transformation of lives across the nations.
        </p>
        <Link href="/give" className="btn btn--gold">
          Ways to give <Arrow />
        </Link>
      </div>
    </section>
  );
}
