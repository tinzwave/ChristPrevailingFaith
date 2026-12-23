import Image from "next/image";
import Link from "next/link";
import { Crown } from "./Icons";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  lead?: string;
  image: string;
  imageAlt: string;
  crumb: string;
  position?: string;
};

export default function PageHero({ eyebrow, title, lead, image, imageAlt, crumb, position = "center" }: Props) {
  return (
    <section className="page-hero">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="page-hero__img"
        style={{ objectPosition: position }}
      />
      <div className="page-hero__shade" />
      <div className="container page-hero__content">
        <nav aria-label="Breadcrumb" className="crumbs">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{crumb}</span>
        </nav>
        <p className="eyebrow eyebrow--light hero__eyebrow">
          <Crown /> {eyebrow}
        </p>
        <h1 className="page-hero__title">{title}</h1>
        {lead && <p className="page-hero__lead">{lead}</p>}
      </div>
    </section>
  );
}
