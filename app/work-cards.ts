/* The six cards in SELECTED WORK, in the order they appear.
   Kept in the repo so the page renders without a database round trip. */

export type WorkCard = {
  no: string;
  title: string;
  blurb: string;
  chips: string[];
  url: string;
  img: string;
  alt: string;
  w: number;
  h: number;
};

export const WORK_CARDS: WorkCard[] = [
  {
    no: '01',
    title: 'Evently',
    blurb:
      'Events with accounts, paid tickets and image uploads. A full-stack exercise in the parts that usually get skipped: authentication, payments and file uploads, with schema validation at every boundary.',
    chips: ['Next.js', 'Clerk', 'Stripe', 'React Hook Form', 'Zod', 'UploadThing'],
    url: 'https://evently-platform-chi.vercel.app/',
    img: '/assets/img/evently.png',
    alt: 'Evently events page: a search field and a category filter above event cards, each with its date and organiser',
    w: 1440,
    h: 754,
  },
  {
    no: '02',
    title: 'Berth',
    blurb:
      'A container console where every box carries a voyage, a port call and a hold. The board answers the two questions that cost money: what is at sea, and what is waiting on you. Next.js App Router, TypeScript and a live MongoDB behind it.',
    chips: ['Next.js', 'TypeScript', 'MongoDB', 'Framer Motion'],
    url: 'https://berth-console.vercel.app/',
    img: '/assets/img/berth.png',
    alt: 'Berth board: eighteen boxes under the console beside a 3D container, with the voyage bands below',
    w: 1440,
    h: 754,
  },
  {
    no: '03',
    title: 'Manifest',
    blurb:
      'Voyage operations for a small carrier: eight screens of boxes, voyages, holds and bookings on a live database, a 3D box you can turn, and a demurrage clock that prices every day a box sits past its free time.',
    chips: ['Next.js', 'TypeScript', 'MongoDB', 'three.js'],
    url: 'https://manifest-console-bice.vercel.app/',
    img: '/assets/img/manifest.png',
    alt: 'Manifest overview: boxes moving, demurrage at risk, sea lanes with their progress and the demurrage clock',
    w: 1440,
    h: 754,
  },
  {
    no: '04',
    title: 'Northside Clinic',
    blurb:
      'Pick a service, choose who you want to see, take an open time. Confirming holds that slot in the database, so two people cannot end up with the same one. Sign-in, a patient\'s own bookings and a reception view sit on top.',
    chips: ['Next.js', 'MongoDB', 'NextAuth', 'Tailwind', 'Zod', 'Framer Motion'],
    url: 'https://clinic-booking-madel.vercel.app/',
    img: '/assets/img/clinic.png',
    alt: 'Northside Clinic home page: the clinic name, opening hours, and a row of doctors with their next free time',
    w: 1440,
    h: 754,
  },
  {
    no: '05',
    title: 'Side A Records',
    blurb:
      'A second-hand record shop, seven screens deep: the racks, a product page, a cart that takes discount codes, checkout, orders and an account. Plain HTML, CSS and JavaScript, with nothing underneath holding it up.',
    chips: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://side-a-records.vercel.app/',
    img: '/assets/img/sidea.png',
    alt: 'Side A Records storefront: the shop name over a grid of second-hand records with prices',
    w: 1440,
    h: 754,
  },
  {
    no: '06',
    title: 'FitClub',
    blurb:
      'Programs, plans and testimonials, with a sign-up form that mails the club directly. Built for a phone first: the hero, the numbers and the sign-up land in one thumb-length scroll.',
    chips: ['React', 'Framer Motion', 'EmailJS'],
    url: 'https://gym-app-eosin.vercel.app/',
    img: '/assets/img/fitclub.png',
    alt: 'FitClub gym landing page: dark hero with a member photo, statistics and a join button',
    w: 1280,
    h: 720,
  },
];
