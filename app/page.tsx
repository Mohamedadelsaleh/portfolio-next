import { getDb } from '@/lib/db';
import StripBoot from './components/StripBoot';
import ContactForm from './components/ContactForm';

export const dynamic = 'force-dynamic';

type WorkDoc = {
  _id: unknown;
  kind: string;
  order: number;
  no?: string;
  title: string;
  tag?: string;
  blurb?: string;
  chips?: string[];
  url?: string;
  img?: string;
  alt?: string;
};

export default async function Page() {
  const db = await getDb();
  const cards = (await db
    .collection('work')
    .find({ kind: 'card' })
    .sort({ order: 1 })
    .toArray()) as unknown as WorkDoc[];

  return (
    <>
      <div className="progress" aria-hidden="true"><span id="bar"></span></div>

      <header className="nav">
        <a className="nav__mark" href="#top" aria-label="Mohamed Adel, back to top">MA</a>
        <nav className="nav__links">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#journey">Journey</a>
          <a href="#talk">Talk</a>
        </nav>
      </header>

      <main>
        <section className="hero" aria-label="Introduction">
          <img className="hero__scene" src="/assets/scene-hero.svg" alt="" width={1440} height={900} />
          <div className="hero__foot">
            <a className="scroll" href="#work"><span className="scroll__line" aria-hidden="true"></span>See the work</a>
            <a className="cv-pill" href="/Mohamed-Adel-Senior-Frontend-Engineer-CV.pdf" type="application/pdf">CV <span className="cv-pill__tag">PDF ↓</span></a>
          </div>
          <div className="hero__inner">
            <p className="kicker"><span className="kicker__dot" aria-hidden="true"></span>Senior frontend engineer · Cairo</p>
            <h1 className="hero__name">Mohamed<br />Adel</h1>
            <p className="hero__hand hand">I build interfaces that ship, and hold.</p>
          </div>
        </section>

        <section className="block block--green" id="work">
          <div className="wrap">
            <p className="eyebrow hand">page one — the work</p>
            <h2 className="block__title">SELECTED<br />WORK</h2>
            <p className="block__sub">Four things I built end to end. Every screenshot is the live app, opened and clicked through on 7 Dec 2026.</p>

            <div className="work-grid">
              {cards.map((card) => (
                <article className="card" key={String(card._id)}>
                  <span className="tape" aria-hidden="true"></span>
                  <a className="card__shot" href={card.url} target="_blank" rel="noopener">
                    <img src={card.img} alt={card.alt} width={1280} height={720} loading="lazy" decoding="async" />
                  </a>
                  <div className="card__body">
                    <p className="card__no">{card.no}</p>
                    <h3>{card.title}</h3>
                    <p>{card.blurb}</p>
                    <ul className="chips">
                      {(card.chips ?? []).map((chip) => <li key={chip}>{chip}</li>)}
                    </ul>
                    <a className="card__link" href={card.url} target="_blank" rel="noopener">Open the live app <span aria-hidden="true">↗</span></a>
                  </div>
                </article>
              ))}
            </div>
            <p className="work__hint hand">The short version of all this is on one page — <a className="work__hintlink" href="/Mohamed-Adel-Senior-Frontend-Engineer-CV.pdf" type="application/pdf">open the CV (PDF)</a> <span aria-hidden="true">↓</span></p>
          </div>
        </section>

        <section className="block fresh" id="fresh">
          <div className="wrap">
            <div id="work-strip" data-strip-name="portfolio"></div>
            <StripBoot />
          </div>
        </section>

        <section className="notebook" id="about">
          <div className="wrap">
            <p className="eyebrow eyebrow--ink hand">page two — who is this guy</p>
            <div className="spread">
              <div className="spread__page spread__page--left">
                <h2 className="hand spread__title">Who is Mohamed?</h2>
                <p>A senior frontend engineer with eight years of shipping React in production, for UK and Canadian companies while based in Cairo. The work I am proudest of is the kind you can open, use, and not think about.</p>
                <p>I own features end to end: the API contract, the state, the edge cases, the review. I have led a frontend for a twelve-person team, built the component library other teams build on, and taught React to twenty-plus students at ITI.</p>
              </div>
              <div className="spread__page spread__page--right">
                <figure className="snap snap--a">
                  <img src="/assets/doodle-terminal.svg" alt="" width={64} height={64} loading="lazy" />
                  <figcaption className="hand">ships the whole slice</figcaption>
                </figure>
                <figure className="snap snap--b">
                  <img src="/assets/doodle-laptop.svg" alt="" width={64} height={64} loading="lazy" />
                  <figcaption className="hand">React · Next · TypeScript</figcaption>
                </figure>
                <figure className="snap snap--c">
                  <img src="/assets/doodle-coffee.svg" alt="" width={64} height={64} loading="lazy" />
                  <figcaption className="hand">GMT+2, remote from Cairo</figcaption>
                </figure>
                <figure className="snap snap--d">
                  <img src="/assets/doodle-check.svg" alt="" width={56} height={56} loading="lazy" />
                  <figcaption className="hand">four products, built end to end</figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        <section className="journey" id="journey">
          <div className="wrap">
            <p className="eyebrow eyebrow--ink hand">page three — the journey</p>
            <div className="note-card">
              <span className="pin" aria-hidden="true"></span>
              <h2 className="note-card__title">Where I have been</h2>
              <ol className="timeline">
                <li>
                  <p className="timeline__when">Jul 2025 — now</p>
                  <div>
                    <h3>Senior Front-End Engineer <span>Brentford FC · London</span></h3>
                    <p>Lead frontend for internal and fan-facing platforms: player-performance, injury and training dashboards for coaches and analysts, built with the data science and backend teams.</p>
                  </div>
                </li>
                <li>
                  <p className="timeline__when">Aug 2022 — Jul 2025</p>
                  <div>
                    <h3>Senior Software Engineer <span>Trufla Technology · Canada</span></h3>
                    <p>Promoted from Intermediate in March 2024. Built the React component library that lifted accessibility and maintainability by 40% and cut load times by 25%, and mentored the developers who kept using it.</p>
                  </div>
                </li>
                <li>
                  <p className="timeline__when">May 2023 — now</p>
                  <div>
                    <h3>External Front-End Instructor <span>ITI · Cairo</span></h3>
                    <p>Hands-on React training built on real frontend problems. 20+ students, 90% of whom landed internships or jobs after the program.</p>
                  </div>
                </li>
                <li>
                  <p className="timeline__when">2018 — 2021</p>
                  <div>
                    <h3>Front-End Engineer <span>TIEC · Egyptian Air Force</span></h3>
                    <p>Platforms for Egypt's innovation programs and the aviation department's internal tools, plus mentorship to startups in TIEC's incubation program.</p>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </section>

        <section className="block block--green how">
          <div className="wrap">
            <p className="eyebrow hand">page four — how I work</p>
            <h2 className="block__title block__title--sm">WHAT IT IS LIKE<br />TO WORK WITH ME</h2>
            <div className="stickies">
              <article className="sticky sticky--a">
                <h3>I own the whole slice</h3>
                <p>From the API contract to the empty state. If the spec is missing, I write it. If an edge case is about to ship, I say so before it does.</p>
              </article>
              <article className="sticky sticky--b">
                <h3>Performance and access are the work</h3>
                <p>Not a cleanup ticket after launch. Keyboard paths, reduced motion and a phone on a slow connection are part of what done means.</p>
              </article>
              <article className="sticky sticky--c">
                <h3>Reviews and mentoring</h3>
                <p>I run code review at work and I teach React at ITI, so explaining a decision is a habit rather than a ceremony.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="block block--terra talk" id="talk">
          <div className="wrap talk__inner">
            <img className="talk__avatar" src="/assets/avatar.svg" alt="" width={200} height={200} />
            <h2 className="talk__title">Let's talk</h2>
            <p className="talk__sub">Looking for a senior frontend engineer in the Gulf, in Europe, or remote from Cairo. Available after 30 days' notice.</p>
            <div className="talk__actions">
              <a className="btn btn--solid" href="mailto:mohamed.adel.saleh77@gmail.com">Email me</a>
              <a className="btn btn--cv" href="/Mohamed-Adel-Senior-Frontend-Engineer-CV.pdf" type="application/pdf">Download CV <span aria-hidden="true">↓</span></a>
              <a className="btn" href="https://github.com/Mohamedadelsaleh" target="_blank" rel="noopener">GitHub</a>
              <a className="btn" href="https://www.linkedin.com/in/mohamed-adel-saleh/" target="_blank" rel="noopener">LinkedIn</a>
            </div>
            <ContactForm />
            <a className="talk__mail" href="mailto:mohamed.adel.saleh77@gmail.com">mohamed.adel.saleh77@gmail.com</a>
            <img className="talk__scene" src="/assets/scene-contact.svg" alt="" width={1440} height={640} loading="lazy" />
          </div>
        </section>
      </main>

      <footer className="foot">
        <p>Mohamed Adel &middot; 2026</p>
      </footer>

      <div className="sound">
        <button id="sound" className="sound__btn" type="button" aria-pressed="false">
          <span className="sound__disc" aria-hidden="true"></span>
          <span className="sound__label">Sound off</span>
        </button>
      </div>

      <script src="/main.js" defer></script>
      <script
        dangerouslySetInnerHTML={{
          __html: `window.WorkStripConfig = { portfolio: {
  kicker: "the rest of the set, all live",
  title: "MORE OF WHAT I SHIPPED",
  sub: "Real pages, not mockups: each card opens the running site. Drag it, or switch to pages if you would rather not scroll.",
  label: "More of my work"
}};`,
        }}
      />
      <script src="/assets/work-data.js"></script>
      <script src="/assets/work-strip.js"></script>
      <link rel="stylesheet" href="/assets/contact-form.css" />
    </>
  );
}
