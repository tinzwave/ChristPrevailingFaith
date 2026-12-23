export const church = {
  name: "Christ Prevailing Faith Church",
  aka: "Rulers International Chapel",
  motto: "Home of Riches & Royalty",
  tagline: "Transforming Royal Destinies, Ruling Nations to Eternal Life of Heaven.",
  apostle: "Apostle Afokeoghene Anthony Edwards",
  apostleShort: "Apst. Afokeoghene A. Edwards",
  address: {
    street: "No. 20 Willie Street, off Deco Road",
    city: "Warri",
    state: "Delta State",
    country: "Nigeria",
  },
  phoneDisplay: "0810 941 3371",
  phoneIntl: "+2348109413371",
  whatsapp: "2348109413371",
  mapQuery: "20 Willie Street, off Deco Road, Warri, Delta State, Nigeria",
};

export type Service = {
  slug: string;
  day: string;
  /** 0 = Sunday … 6 = Saturday (Africa/Lagos time) */
  weekday: number;
  hour: number;
  minute: number;
  time: string;
  title: string;
  blurb: string;
  image: string;
  imageAlt: string;
};

export const services: Service[] = [
  {
    slug: "sunday",
    day: "Sunday",
    weekday: 0,
    hour: 8,
    minute: 0,
    time: "8:00 AM",
    title: "Signs & Wonders Service",
    blurb:
      "Our main gathering. Spirit-filled praise, the uncompromising word of faith and the demonstration of the power of the Holy Ghost.",
    image: "/img/joyful-worship.jpg",
    imageAlt: "Worshippers singing joyfully with hands lifted during a church service",
  },
  {
    slug: "wednesday",
    day: "Wednesday",
    weekday: 3,
    hour: 17,
    minute: 0,
    time: "5:00 PM",
    title: "Holy Communion Service",
    blurb:
      "A midweek table of remembrance and renewal. We gather around the finished work of Christ and receive grace for the days ahead.",
    image: "/img/bible-congregation.jpg",
    imageAlt: "A congregation member holding an open Bible during service",
  },
  {
    slug: "friday",
    day: "Friday",
    weekday: 5,
    hour: 9,
    minute: 0,
    time: "9:00 AM",
    title: "Anointing, Prayer & Deliverance",
    blurb:
      "A morning of fervent prayer, the anointing that breaks every yoke, and deliverance into your royal destiny.",
    image: "/img/elder-praying.jpg",
    imageAlt: "An elder with hands clasped in fervent prayer",
  },
];

export const statements = [
  {
    key: "vision",
    label: "Vision",
    heading: "Raising disciples of the word of faith",
    body:
      "Raising disciples to go with the word of faith and the work of Christ to transform all the oppression of the devil, through the demonstration of the power of the Holy Ghost, into their royal destinies.",
  },
  {
    key: "mission",
    label: "Mission",
    heading: "Raising an army for all nations",
    body:
      "Raising an army to go to all nations with the missions of evangelism, the word of faith and the work of Christ, to transform all the oppression of the devil through the demonstration of the power of the Holy Ghost, to rule and lead royal destinies and nations to the eternal life of heaven.",
  },
  {
    key: "mandate",
    label: "Mandate",
    heading: "Sent to transform destinies",
    body:
      "God sent Afokeoghene Anthony Edwards to transform all the oppression of the devil by the preaching of the word of faith and the work of Christ, through the demonstration of the power of the Holy Ghost, into their royal destinies.",
  },
] as const;

export const whatsappLink = (text?: string) =>
  `https://wa.me/${church.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(church.mapQuery)}`;
export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(church.mapQuery)}&output=embed`;
