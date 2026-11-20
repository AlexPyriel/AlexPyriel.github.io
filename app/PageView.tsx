import type { CSSProperties } from 'react';
import { LANGUAGES, type Content, type Para, type Screenshots } from './content';

function Segments({ para }: { para: Para }) {
  return (
    <>
      {para.map((seg, i) =>
        typeof seg === 'string' ? (
          seg
        ) : (
          <a key={i} href={seg[1]} target="_blank" rel="noreferrer">
            {seg[0]}
          </a>
        ),
      )}
    </>
  );
}

type Size = readonly [number, number];

const ratio = ([w, h]: Size) => `${w} / ${h}`;
const isPortrait = (size?: Size) => !!size && size[1] > size[0];

/** A vertical clip shares one row with a single row of screenshots. */
const sharesRow = (video?: Size, groups?: readonly Screenshots[]) =>
  isPortrait(video) && groups?.length === 1;

/**
 * Column widths for a shared row: each column gets width in proportion to its
 * aspect ratio, so the clip and the screenshots end up the same height whatever
 * their pixel sizes.
 */
function mediaRowColumns(video?: Size, groups?: readonly Screenshots[]): CSSProperties | undefined {
  if (!sharesRow(video, groups)) return undefined;
  const screens = groups![0];
  const n = screens.src.length;
  // Clip width relative to one screenshot's width at equal height.
  const k = video![0] / video![1] / (screens.size[0] / screens.size[1]);
  // n gaps sit in the row (one beside the clip, n - 1 between screenshots).
  return { gridTemplateColumns: `calc((100% - ${n * MEDIA_GAP}px) * ${k / (k + n)}) 1fr` };
}

/** Must match the gap of .mediaRow and .screens in globals.css. */
const MEDIA_GAP = 8;

function lines(parts: readonly string[]) {
  return parts.map((part, i) => (
    <span key={part}>
      {i > 0 && <br />}
      {part}
    </span>
  ));
}

export default function PageView({ c }: { c: Content }) {
  return (
    <main>
      <nav className="nav shell">
        <a className="brand" href="#top">
          AB<span>.</span>
        </a>
        <div className="navLinks">
          <a href="#about">{c.nav.about}</a>
          <a href="#work">{c.nav.work}</a>
          <a href="#experience">{c.nav.experience}</a>
        </div>
        <div className="navRight">
          <a
            className="navCta"
            href="https://t.me/AlexPyriel"
            target="_blank"
            rel="noreferrer"
            aria-label={c.nav.ctaAria}
          >
            {c.nav.cta} <span>↗</span>
          </a>
          {/* Last in the row, so a longer CTA label never shifts it. */}
          <div className="langSwitch" role="group" aria-label="Language">
            {LANGUAGES.map((l) =>
              l.lang === c.lang ? (
                <span key={l.lang} className="on" aria-current="page" title={l.name}>
                  {l.label}
                </span>
              ) : (
                <a key={l.lang} href={l.href} hrefLang={l.lang} lang={l.lang} title={l.name}>
                  {l.label}
                </a>
              ),
            )}
          </div>
        </div>
      </nav>

      <section className="hero shell" id="top">
        <div className="heroEyebrow">
          <i /> {c.hero.eyebrow}
        </div>
        <h1>
          {c.hero.first}
          <br />
          {c.hero.last}
          <span>.</span>
        </h1>
        <div className="heroBottom">
          <p>{c.hero.copy}</p>
          <a href="#work">{c.hero.link}</a>
        </div>
        <div className="orbit portraitOrbit" aria-hidden="true">
          <b />
          <em />
          <img src="/aleksandr-portrait-bw.png" alt="" />
        </div>
      </section>

      <section className="about shell section" id="about">
        <p className="label">{c.about.label}</p>
        <div className="aboutGrid">
          <h2>{lines(c.about.heading)}</h2>
          <div className="aboutCopy">
            <p>{c.about.copy}</p>
            <small>{c.about.note}</small>
          </div>
        </div>
        <div className="skills">
          {c.skills.map((x) => (
            <span key={x}>{x}</span>
          ))}
        </div>
      </section>

      <section className="work section" id="work">
        <div className="shell sectionHead">
          <p className="label">{c.work.label}</p>
          <h2>{c.work.heading}</h2>
          <p>{c.work.sub}</p>
        </div>
        <div className="shell">
          {c.projects.map((p) => (
            <article className="project" key={p.n}>
              <div className="projectMedia">
                <div className={`visual ${p.tone}`}>
                  <img className="singleProjectImage" src={p.image} alt={p.imageAlt} />
                  <span>{p.n}</span>
                  <small>{p.platforms}</small>
                </div>
                {(p.video || p.screenshots) && (
                  <div
                    className={sharesRow(p.video?.size, p.screenshots) ? 'mediaRow' : 'mediaStack'}
                    style={mediaRowColumns(p.video?.size, p.screenshots)}
                  >
                    {p.video && (
                      <figure
                        className={`projectVideo${isPortrait(p.video.size) ? ' portrait' : ''}`}
                        style={p.video.size ? { ['--ar' as string]: ratio(p.video.size) } : undefined}
                      >
                        <figcaption>
                          <span className="videoLabel">▶ {c.work.video}</span>
                          {p.video.caption && <span>{p.video.caption}</span>}
                        </figcaption>
                        <video
                          controls
                          playsInline
                          preload="none"
                          poster={p.video.poster}
                          src={p.video.src}
                          aria-label={`${p.title} — ${c.work.video}`}
                        />
                      </figure>
                    )}
                    {p.screenshots && (
                      <figure className="projectVideo projectScreens">
                        <figcaption>
                          <span className="videoLabel">{c.work.screenshots}</span>
                        </figcaption>
                        {p.screenshots.map((group) => (
                          <div
                            key={group.src[0]}
                            className="screens"
                            style={{
                              ['--ar' as string]: ratio(group.size),
                              ['--n' as string]: group.src.length,
                            }}
                          >
                            {group.src.map((src) => (
                              <a key={src} href={src} target="_blank" rel="noreferrer">
                                <img
                                  src={src}
                                  alt={`${p.title} — ${c.work.screenshots}`}
                                  loading="lazy"
                                />
                              </a>
                            ))}
                          </div>
                        ))}
                      </figure>
                    )}
                  </div>
                )}
              </div>
              <div className="projectInfo">
                <div>
                  <p className="meta">
                    {p.role} · {p.platforms}
                  </p>
                  <h3 className={p.title.length > 30 ? 'longTitle' : undefined}>{p.title}</h3>
                  <p className="projectSubtitle">{p.subtitle}</p>
                </div>
                <p className="desc">{p.desc}</p>
                <div>
                  <h4>{c.work.contribution}</h4>
                  <p>{p.contribution}</p>
                </div>
                {p.caseStudy && (
                  <details className="caseStudy">
                    <summary>
                      <span className="csHead">
                        <span className="csLabel">{p.caseStudy.label}</span>
                        <span className="csTitle">{p.caseStudy.title}</span>
                      </span>
                      <span className="csChevron" aria-hidden="true">
                        ⌄
                      </span>
                    </summary>
                    <div className="caseStudyBody">
                      {p.caseStudy.body.map((para, i) => (
                        <p key={i}>
                          <Segments para={para} />
                        </p>
                      ))}
                    </div>
                  </details>
                )}
                <div className="tech">
                  {p.tech.map((x) => (
                    <span key={x}>{x}</span>
                  ))}
                </div>
                <div className="actions">
                  <a href={p.link} target="_blank" rel="noreferrer">
                    {p.store} ↗
                  </a>
                  {p.moreStores?.map((s) => (
                    <a
                      key={s.link}
                      className="storeAction"
                      href={s.link}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {s.store} ↗
                    </a>
                  ))}
                  {p.site && (
                    <a className="secondaryAction" href={p.site} target="_blank" rel="noreferrer">
                      {c.work.view}
                    </a>
                  )}
                </div>
                {p.note && <p className="availabilityNote">{p.note}</p>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="experience shell section" id="experience">
        <p className="label">{c.experience.label}</p>
        <div className="experienceGrid">
          <div>
            <h2>{lines(c.experience.heading)}</h2>
            <div className="language">
              {c.experience.languages.map((l, i) => (
                <p key={i}>
                  <Segments para={l} />
                </p>
              ))}
            </div>
          </div>
          <div className="timeline">
            {c.jobs.map((x) => (
              <div key={x.company}>
                <span>{x.date}</span>
                <h3>{x.company}</h3>
                <h4>{x.role}</h4>
                {x.text.map((entry, i) =>
                  typeof entry === 'string' ? (
                    <p key={i}>{entry}</p>
                  ) : (
                    <div className="jobProject" key={i}>
                      <strong>{entry.project}</strong>
                      {(typeof entry.text === 'string' ? [entry.text] : entry.text).map((para) => (
                        <p key={para}>{para}</p>
                      ))}
                    </div>
                  ),
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="education">
          <p className="label">{c.experience.educationLabel}</p>
          {c.experience.education.map((e) => (
            <p key={e.school}>
              <strong>{e.school}</strong> — {e.degree}
            </p>
          ))}
        </div>
      </section>

      <footer id="contact">
        <div className="shell contact">
          <p className="label">{c.contact.label}</p>
          <p>{c.contact.lead}</p>
          <h2>
            {c.contact.headingTop}
            <br />
            <em>{c.contact.headingEm}</em>
          </h2>
          <div className="contactLinks">
            {c.contact.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                {...(l.href.startsWith('mailto:')
                  ? {}
                  : { target: '_blank', rel: 'noreferrer' })}
              >
                {l.label}
              </a>
            ))}
          </div>
          <div className="footerBottom">
            <span>© {new Date().getFullYear()} Aleksandr Boiarintsev</span>
            <span>{c.contact.role}</span>
            <a href="#top">{c.contact.backToTop}</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
