import Scope from "@/components/Scope";
import Reveal from "@/components/Reveal";
import Films from "@/components/Films";
import Calendar from "@/components/Calendar";
import {
  IG,
  ig,
  battles,
  booking,
  branches,
  calendar,
  cities,
  clips,
  drop,
  films,
  photos,
  reel,
  roster,
} from "@/data";

const pad = (n: number) => String(n).padStart(2, "0");

function Tag({ n, label }: { n: string; label: string }) {
  return (
    <p className="tag" data-reveal>
      <span>{n}</span>
      <span>{label}</span>
    </p>
  );
}

export default function Home() {
  return (
    <>
      <Scope />
      <Reveal />
      <div className="grain" aria-hidden />

      <header className="bar">
        <a href="#top" className="bar__mark">
          SNPZ<sup>®</sup>
        </a>
        <nav>
          <a href="#roster">Roster</a>
          <a href="#clips">Clips</a>
          <a href="#films">Films</a>
          <a href="#dates">Dates</a>
          <a href="#drop">Drop</a>
          <a href="#book">Book</a>
        </nav>
        <a href={IG} target="_blank" rel="noreferrer" className="bar__ig">
          IG ↗
        </a>
      </header>

      <main id="top">
        {/* ───────── HERO ───────── */}
        <section className="hero">
          <div className="hero__hair hero__hair--v" aria-hidden />
          <div className="hero__hair hero__hair--h" aria-hidden />

          <p className="hero__meta">
            <span>KRUMP</span>
            <span>EST. 2014</span>
            <span>TARGET → WORLDWIDE</span>
          </p>

          <h1 className="hero__title" aria-label="Sniper Fam">
            <span className="hero__line">
              {"SN".split("").map((c, i) => (
                <b key={i} style={{ "--i": i } as React.CSSProperties}>
                  {c}
                </b>
              ))}
              <b className="hero__i" style={{ "--i": 2 } as React.CSSProperties}>
                I<em aria-hidden />
              </b>
              {"PER".split("").map((c, i) => (
                <b key={i} style={{ "--i": i + 3 } as React.CSSProperties}>
                  {c}
                </b>
              ))}
            </span>
            <span className="hero__line hero__line--two">
              <i>the</i>
              {"FAM".split("").map((c, i) => (
                <b key={i} style={{ "--i": i + 6 } as React.CSSProperties}>
                  {c}
                </b>
              ))}
            </span>
          </h1>

          <div className="hero__foot">
            <p className="hero__welcome">
              Welcome to
              <br />
              our universe.
            </p>
            <p className="hero__sub">
              Sniper fam | Street Ish fam | Chroma fam
              <br />
              Worldwide since 2014.
            </p>
            <a href="#fam" className="hero__down" aria-label="Scroll">
              ↓
            </a>
          </div>
        </section>

        {/* ───────── CITY TAPE ───────── */}
        <div className="tape" aria-label="Cities">
          <div className="tape__track">
            {[0, 1].map((k) => (
              <span key={k} aria-hidden={k === 1}>
                {cities.map((c) => (
                  <span key={c}>
                    {c} <s>✕</s>{" "}
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>

        {/* ───────── FAM ───────── */}
        <section id="fam" className="fam">
          <Tag n="01" label="One scope, three fams" />
          <p className="fam__lede" data-reveal>
            Born in krump, built in the circle. Since 2014 the fam has been showing up
            at sessions and battles from St Denis to Taipei — same target every time.
          </p>
          <ol className="fam__list">
            {branches.map((b, i) => (
              <li key={b.tag} data-reveal style={{ "--d": i } as React.CSSProperties}>
                <span className="fam__tag">{b.tag}</span>
                <h2>{b.name}</h2>
                <p>{b.line}</p>
              </li>
            ))}
          </ol>
          <p className="fam__hash" data-reveal>
            #SNIPERZ #STREETISHZ #CHROMAZ
          </p>
        </section>

        {/* ───────── ROSTER ───────── */}
        <section id="roster" className="roster">
          <Tag n="02" label="In the scope" />
          <ul>
            {roster.map((m, i) => {
              const inner = (
                <>
                  <span className="roster__n">{pad(i + 1)}</span>
                  <span className="roster__name">
                    {m.name}
                    {m.from ? <small> {m.from}</small> : null}
                  </span>
                  {m.aka ? <span className="roster__aka">aka {m.aka}</span> : <span />}
                  <span className="roster__handle">{m.handle ? `@${m.handle}` : "—"}</span>
                </>
              );
              return (
                <li key={m.name} data-reveal>
                  {m.handle ? (
                    <a href={ig(m.handle)} target="_blank" rel="noreferrer">
                      {inner}
                    </a>
                  ) : (
                    <div data-lock>{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
          <p className="roster__more" data-reveal>
            + the rest of the fam, worldwide.
          </p>
        </section>

        {/* ───────── PHOTOS (optional) ───────── */}
        {photos.length > 0 && (
          <section className="frames">
            {photos.map((p, i) => (
              <figure key={p.src} data-reveal style={{ "--d": i % 3 } as React.CSSProperties}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.src} alt={p.caption} loading="lazy" />
                <figcaption>
                  {pad(i + 1)} — {p.caption}
                </figcaption>
              </figure>
            ))}
          </section>
        )}

        {/* ───────── CLIPS ───────── */}
        <section id="clips" className="clips">
          <Tag n="03" label="Clips — tap to watch" />
          <div className="clips__head" data-reveal>
            <h2>
              Rounds
              <br />
              <i>on record.</i>
            </h2>
            <p>
              {pad(clips.length)} reels picked from the feed.
              <br />
              Full battles on YouTube.
            </p>
          </div>
          <ol className="clips__rail">
            {clips.map((c, i) => (
              <li key={c.code} data-reveal style={{ "--d": i % 3 } as React.CSSProperties}>
                <a href={reel(c.code)} target="_blank" rel="noreferrer" className="clip">
                  <span className="clip__ghost" aria-hidden>
                    {pad(i + 1)}
                  </span>
                  <span className="clip__top">
                    <span>CLIP {pad(i + 1)}</span>
                    <span>/{pad(clips.length)}</span>
                  </span>
                  <span className="clip__play" aria-hidden>
                    <svg viewBox="0 0 60 60">
                      <circle cx="30" cy="30" r="28" />
                      <path d="M24 19 L42 30 L24 41 Z" />
                    </svg>
                  </span>
                  <span className="clip__body">
                    <strong>{c.who}</strong>
                    {c.aka ? <em>{c.aka}</em> : null}
                  </span>
                  <span className="clip__foot">
                    <span>{c.event}</span>
                    <span>via @{c.via} ↗</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </section>

        {/* ───────── FILMS ───────── */}
        <section id="films" className="films-sec">
          <Tag n="04" label="Full battles" />
          <h2 className="sec-title" data-reveal>
            Watch it
            <br />
            <i>all the way through.</i>
          </h2>
          <div data-reveal>
            <Films films={films} />
          </div>
        </section>

        {/* ───────── BATTLE LOG ───────── */}
        <section id="log" className="log">
          <Tag n="05" label="Battle log" />
          <h2 className="log__title" data-reveal>
            Music stops.
            <br />
            <i>The round doesn&rsquo;t.</i>
          </h2>
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Event</th>
                <th>Where</th>
                <th>Note</th>
              </tr>
            </thead>
            <tbody>
              {battles.map((b, i) => (
                <tr key={b.event} data-reveal>
                  <td>{pad(i + 1)}</td>
                  <td>{b.event}</td>
                  <td>{b.where}</td>
                  <td>{b.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* ───────── CALENDAR ───────── */}
        <section id="dates" className="cal">
          <Tag n="06" label="Next up" />
          <h2 className="sec-title" data-reveal>
            Where to
            <br />
            <i>find us next.</i>
          </h2>
          <div data-reveal>
            <Calendar gigs={calendar} ig={IG} />
          </div>
        </section>

        {/* ───────── DROP ───────── */}
        <section id="drop" className="drop">
          <div className="drop__sticker" data-reveal>
            <span>SNIPERZ</span>
            <span>CLOTHING</span>
          </div>
          <Tag n="07" label="Merch" />
          <h2 className="drop__title" data-reveal>
            {drop.title}
          </h2>
          <p className="drop__line" data-reveal>
            {drop.line}
          </p>
          <a className="drop__cta" href={ig(drop.handle)} target="_blank" rel="noreferrer" data-reveal>
            <span>See the drop</span>
            <span>@{drop.handle} ↗</span>
          </a>
        </section>
      </main>

      {/* ───────── FOOTER ───────── */}
      <footer id="book" className="foot">
        <Tag n="08" label="Book the fam" />
        <div className="book" data-reveal>
          <ul className="book__offers">
            {booking.offers.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
          <div className="book__acts">
            <a href={booking.dm} target="_blank" rel="noreferrer" className="book__btn">
              <span>Send a DM</span>
              <span>↗</span>
            </a>
            {booking.email ? (
              <a href={`mailto:${booking.email}`} className="book__btn book__btn--ghost">
                <span>{booking.email}</span>
                <span>✉</span>
              </a>
            ) : null}
          </div>
        </div>
        <a href={IG} target="_blank" rel="noreferrer" className="foot__big">
          @sniperfam
          <br />
          <span>.worldwide</span>
        </a>
        <div className="foot__row">
          <span>Your character starts with you. You can&rsquo;t fake it.</span>
          <span>SNIPER FAM © 2014—{new Date().getFullYear()}</span>
        </div>
      </footer>
    </>
  );
}
