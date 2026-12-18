import type { CSSProperties } from "react";
import { Fan } from "./fan";
import styles from "./page.module.css";
import { SpineLight } from "./spine";
import { months, span, work } from "./work";

const profiles = [
  { name: "GitHub", host: "github.com/smarchetti", href: "https://github.com/smarchetti" },
  { name: "X", host: "x.com/smarchetti", href: "https://x.com/smarchetti" },
  {
    name: "LinkedIn",
    host: "linkedin.com/in/seanmarchetti",
    href: "https://www.linkedin.com/in/seanmarchetti/",
  },
];

const corners = [
  { left: "0%", top: "0%" },
  { left: "100%", top: "0%" },
  { left: "0%", top: "100%" },
  { left: "100%", top: "100%" },
];

function Plus({ style }: { style: CSSProperties }) {
  return (
    <svg className={styles.mark} style={style} viewBox="0 0 15 15" aria-hidden="true">
      <path d="M7.5 0v15M0 7.5h15" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

function Arrow() {
  return (
    <svg className={styles.arrow} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M6 14 14 6M7 6h7v7" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

const longest = Math.max(...work.map((job) => months(job.from, job.to ?? job.from)));

export default function Home() {
  return (
    <main>
      <div id="track" className={styles.track}>
        <noscript>
          <style>{`#track { --p: 1; height: auto; }`}</style>
        </noscript>
        <div className={styles.stage}>
          <Fan trackId="track" />
          <div className={styles.page}>
            <div className={styles.grid}>
              <h1 className={`${styles.cell} ${styles.name}`}>
                {["Sean", "Marchetti"].map((word, index) => (
                  <span key={word} className={styles.word}>
                    <span style={{ "--w": index } as CSSProperties}>{word}</span>{" "}
                  </span>
                ))}
              </h1>
              <div
                className={`${styles.cell} ${styles.spacer}`}
                style={{ "--i": 1 } as CSSProperties}
                data-fan-cell
              />
              <ul className={styles.links} aria-label="Profiles">
                {profiles.map((profile, index) => (
                  <li key={profile.href}>
                    <a
                      className={`${styles.cell} ${styles.link}`}
                      style={{ "--i": index + 2 } as CSSProperties}
                      href={profile.href}
                      rel="me"
                    >
                      <Arrow />
                      <span className={styles.label}>{profile.name}</span>
                      <span className={styles.host}>
                        {profile.host.split("/").map((part, i) => (
                          <span key={part}>
                            {i > 0 && (
                              <>
                                /<wbr />
                              </>
                            )}
                            {part}
                          </span>
                        ))}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              {corners.map((corner) => (
                <Plus key={`${corner.left}-${corner.top}`} style={corner} />
              ))}
            </div>
          </div>
        </div>
      </div>
      <section className={styles.work} aria-labelledby="work-title">
        <SpineLight />
        <h2 id="work-title" className={styles.workTitle}>
          Work
        </h2>
        <ol className={styles.timeline}>
          {work.map((job) => (
            <li
              key={job.company}
              className={styles.entry}
              data-from={job.from}
              data-to={job.to ?? undefined}
              style={{ "--t": months(job.from, job.to ?? job.from) / longest } as CSSProperties}
            >
              <span className={styles.tenure} aria-hidden="true" />
              <Plus style={{ left: "0%", top: "0%" }} />
              <div className={styles.job}>
                <h3 className={styles.company}>{job.company}</h3>
                <p className={styles.role}>
                  {job.title.split(" → ").map((part, index) => (
                    <span key={part}>
                      {index > 0 && (
                        <>
                          <span aria-hidden="true"> → </span>
                          <span className={styles.srOnly}> to </span>
                        </>
                      )}
                      {part}
                    </span>
                  ))}
                </p>
              </div>
              <span className={styles.years}>{span(job)}</span>
            </li>
          ))}
        </ol>
        <div className={styles.timelineEnd} data-closing>
          <Plus style={{ left: "0%", top: "0%" }} />
        </div>
      </section>
    </main>
  );
}
