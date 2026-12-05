import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CompetitionAnimations } from "./CompetitionAnimations";
import styles from "./national-competition.module.css";

export const metadata: Metadata = {
  title: "National Competition 2027 | Enactus Philippines",
  description:
    "The Enactus Philippines National Competition returns in 2027. Follow official channels for confirmed dates, venue, and registration details.",
};

const upcomingDetails = [
  { label: "Competition format", value: "To be announced" },
  { label: "Dates and venue", value: "To be announced" },
  { label: "Applications", value: "Updates coming soon" },
];

const recapLinks = [
  {
    href: "/2026-national-competition/results/top-30",
    label: "Early-Stage Competition results",
    detail: "Meet the teams and projects from the 2026 competition.",
  },
  {
    href: "/2026-national-competition/results/khan-academy-challenge",
    label: "Khan Academy Challenge results",
    detail: "See the awardees from the 2026 special track.",
  },
  {
    href: "/2026-national-competition/programme-of-activities",
    label: "2026 programme of activities",
    detail: "Revisit the programme from the National Competition and summit.",
  },
];

const summitPhotos = [
  {
    src: "/summit-photos/1.jpg",
    alt: "Delegates gathered in the auditorium during the 2026 summit",
  },
  {
    src: "/summit-photos/2.jpg",
    alt: "Two summit leaders wearing their event medals in 2026",
  },
  {
    src: "/summit-photos/3.jpg",
    alt: "Student presenters sharing their project on stage in 2026",
  },
  {
    src: "/summit-photos/4.jpg",
    alt: "A delegate speaking during a 2026 panel discussion",
  },
];

export default function NationalCompetitionPage() {
  return (
    <main className={styles.page} data-competition-page>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <h1 className={styles.heroTitle} data-competition-reveal>
            <span>National</span>
            <span>Competition</span>
          </h1>

          <div className={styles.heroDetails}>
            <p className={styles.heroIntro} data-competition-reveal>
              Enactus Philippines returns with its National Competition in
              <strong> 2027</strong>. A new year for student teams building
              entrepreneurial solutions to real community challenges.
            </p>
            <p
              className={styles.heroYear}
              aria-hidden="true"
              data-competition-reveal
            >
              {["2", "0", "2", "7"].map((digit, index) => (
                <span
                  className={styles.heroYearDigit}
                  key={`${digit}-${index}`}
                  style={
                    { "--digit-index": index } as React.CSSProperties
                  }
                >
                  {digit}
                </span>
              ))}
            </p>
          </div>
          <p className={styles.announcementNote} data-competition-reveal>
            Dates, venue, competition format, and application details will be
            shared once confirmed.
          </p>
          <a className={styles.heroAction} href="#recap">
            See the 2026 highlights
            <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className={styles.returnSection}>
        <div className={styles.sectionGrid}>
          <h2 className={styles.sectionTitle} data-competition-reveal>
            Student ventures return.
          </h2>
          <div className={styles.sectionCopy} data-competition-reveal>
            <p>
              The 2026 relaunch brought Enactus teams together around
              early-stage social ventures. In 2027, the National Competition
              continues that momentum with the return of the Enactus Core
              Competition.
            </p>
            <p>
              The next announcement will share how teams can take part. Until
              then, keep developing the ideas that can create lasting change in
              your community.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.detailsSection}>
        <div className={styles.sectionGrid}>
          <div className={styles.detailsHeading} data-competition-reveal>
            <h2 className={styles.sectionTitle}>2027 details are taking shape.</h2>
            <p>
              We&apos;ll publish confirmed information here and through
              Enactus Philippines&apos; official channels.
            </p>
          </div>
          <dl className={styles.detailsList}>
            {upcomingDetails.map((item, index) => (
              <div
                className={styles.detailRow}
                data-competition-reveal
                style={{ "--reveal-delay": `${index * 80}ms` } as React.CSSProperties}
                key={item.label}
              >
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={styles.recapSection} id="recap">
        <div className={styles.sectionGrid}>
          <div className={styles.recapIntro} data-competition-reveal>
            <h2 className={styles.sectionTitle}>Look back at 2026.</h2>
            <p>
              While the next competition comes together, revisit the projects,
              awardees, and programme from last year.
            </p>
          </div>
          <ul className={styles.recapList}>
            {recapLinks.map((item, index) => (
              <li
                key={item.href}
                data-competition-reveal
                style={{ "--reveal-delay": `${index * 80}ms` } as React.CSSProperties}
              >
                <Link href={item.href} className={styles.recapLink}>
                  <span>
                    <span className={styles.recapLabel}>{item.label}</span>
                    <span className={styles.recapDetail}>{item.detail}</span>
                  </span>
                  <ArrowUpRight aria-hidden="true" className={styles.linkIcon} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.photoSection}>
        <div className={styles.sectionGrid}>
          <div className={styles.photoIntro} data-competition-reveal>
            <h2 className={styles.sectionTitle}>The 2026 gathering.</h2>
            <p>
              A look back at the students and projects that brought the
              National Competition and Innovation Summit to life.
            </p>
          </div>
          <div className={styles.photoGrid} data-competition-reveal>
            {summitPhotos.map((photo) => (
              <figure className={styles.photoTile} key={photo.src}>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 700px) 100vw, 50vw"
                  className={styles.photo}
                />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.contactSection}>
        <div className={styles.contactInner}>
          <h2 data-competition-reveal>
            Stay close to what&apos;s next.
          </h2>
          <div className={styles.contactActions} data-competition-reveal>
            <p>
              Follow Enactus Philippines for official 2027 announcements and
              participation updates.
            </p>
            <div className={styles.actionLinks}>
              <a href="https://www.enactus.ph" className={styles.primaryLink}>
                Visit Enactus Philippines
                <ArrowUpRight aria-hidden="true" />
              </a>
              <a href="mailto:enactusph@enactus.org" className={styles.secondaryLink}>
                Contact the Secretariat
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <p>Enactus Philippines</p>
        <span>National Competition 2027</span>
      </footer>

      <CompetitionAnimations />
    </main>
  );
}
