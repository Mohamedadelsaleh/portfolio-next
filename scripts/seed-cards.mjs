import { MongoClient } from 'mongodb';
import { readFileSync } from 'node:fs';

const env = Object.fromEntries(readFileSync(new URL('../.env.local', import.meta.url), 'utf8')
  .split('\n').filter(Boolean).map(l => { const i = l.indexOf('='); return [l.slice(0, i), l.slice(i + 1)]; }));

const cards = [
  { order: 1, no: '01', title: 'Evently',
    blurb: 'Events with accounts, paid tickets and image uploads. A full-stack exercise in the parts that usually get skipped: authentication, payments and file uploads, with schema validation at every boundary.',
    chips: ['Next.js', 'Clerk', 'Stripe', 'React Hook Form', 'Zod', 'UploadThing'],
    url: 'https://evently-platform-chi.vercel.app/', img: '/assets/img/evently.png',
    alt: 'Evently events page: a search field and a category filter above three event cards - Cairo Jazz Night at GBP 350, a free Next.js talk and the Nile Corniche 10K Run - each with its date and organiser' },
  { order: 2, no: '02', title: 'NexSphere Admin Dashboard',
    blurb: 'Sales, leads and revenue on one screen: charts, totals and per-metric drill-downs. Dense data without the page feeling slow, because the query layer caches and refetches and every panel is a reusable component.',
    chips: ['React', 'Recharts', 'React Query', 'Material UI'],
    url: 'https://nexsphare-admin-dashboard.vercel.app/', img: '/assets/img/nexsphere.png',
    alt: 'NexSphere dashboard: revenue and lead cards, a leads donut chart and a revenue chart' },
  { order: 3, no: '03', title: 'AI T-Shirt App',
    blurb: 'Colour and customise a t-shirt in 3D, generate a design with AI, then order it. The hard part was state: one 3D scene, a generated texture and a cart that all have to agree on the same design.',
    chips: ['React', 'Three.js', 'React Three Fiber', 'DALL\u00b7E', 'Framer Motion'],
    url: 'https://ai-t-shirt-app.vercel.app/', img: '/assets/img/aitshirt.png',
    alt: "AI T-Shirt app landing page with the words LET'S DO IT beside a red t-shirt" },
  { order: 4, no: '04', title: 'FitClub',
    blurb: 'Programs, plans and testimonials, with a sign-up form that mails the club directly. Built for a phone first: the hero, the numbers and the sign-up land in one thumb-length scroll.',
    chips: ['React', 'Framer Motion', 'EmailJS'],
    url: 'https://gym-app-eosin.vercel.app/', img: '/assets/img/fitclub.png',
    alt: 'FitClub gym landing page: dark hero with a member photo, statistics and a join button' },
];

const client = new MongoClient(env.MONGODB_URI);
await client.connect();
const work = client.db('portfolio').collection('work');
await work.updateMany({ kind: { $exists: false } }, { $set: { kind: 'strip' } });
for (const c of cards) await work.updateOne({ kind: 'card', order: c.order }, { $set: { ...c, kind: 'card' } }, { upsert: true });
console.log('cards:', await work.countDocuments({ kind: 'card' }), 'strip:', await work.countDocuments({ kind: 'strip' }));
await client.close();
