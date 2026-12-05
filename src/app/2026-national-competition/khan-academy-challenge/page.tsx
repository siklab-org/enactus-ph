import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CompetitionAnimations } from "../CompetitionAnimations";
import styles from "../national-competition.module.css";

export const metadata: Metadata = {
  title: "Khan Academy Education Impact Challenge 2027 | Enactus Philippines",
  description:
    "The next Khan Academy Education Impact Challenge is taking shape. Follow Enactus Philippines for confirmed 2027 track and application updates, and revisit the 2026 results.",
};

const upcomingDetails = [
  { label: "Challenge track", value: "To be confirmed" },
  { label: "Eligibility and format", value: "Details forthcoming" },
  { label: "Dates and applications", value: "Updates coming soon" },
];

export default function KhanAcademyChallengePage() {
  return (
    <main className={styles.page} data-competition-page>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <h1 className={styles.heroTitle} data-competition-reveal>
            <span>Khan Academy</span>
            <span>Education Impact</span>
            <span>Challenge</span>
          </h1>

          <div className={styles.heroDetails}>
            <p className={styles.heroIntro} data-competition-reveal>
              A new season of education innovation is on the horizon. Follow
              along as details for the <strong>2027 challenge</strong> take
              shape.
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
                  style={{ "--digit-index": index } as CSSProperties}
                >
                  {digit}
                </span>
              ))}
            </p>
          </div>
          <p className={styles.announcementNote} data-competition-reveal>
            Track availability, eligibility, dates, and application details
            will be shared through official Enactus Philippines channels once
            confirmed.
          </p>
          <Link
            className={styles.heroAction}
            href="/2026-national-competition/results/khan-academy-challenge"
          >
            Explore the 2026 results
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className={styles.returnSection}>
        <div className={styles.sectionGrid}>
          <h2 className={styles.sectionTitle} data-competition-reveal>
            Better learning, built together.
          </h2>
          <div className={styles.sectionCopy} data-competition-reveal>
            <p>
              The Khan Academy Education Impact Challenge brings student
              changemakers together to explore how free learning resources can
              reach more students, teachers, and communities.
            </p>
            <p>
              As the next challenge takes shape, keep developing ideas that
              make learning more accessible and meaningful. Confirmed
              participation details will be published here and through
              Enactus Philippines&apos; official channels.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.detailsSection}>
        <div className={styles.sectionGrid}>
          <div className={styles.detailsHeading} data-competition-reveal>
            <h2 className={styles.sectionTitle}>
              2027 details are taking shape.
            </h2>
            <p>
              We&apos;ll share the next announcement as soon as information is
              confirmed.
            </p>
          </div>
          <dl className={styles.detailsList}>
            {upcomingDetails.map((item, index) => (
              <div
                className={styles.detailRow}
                data-competition-reveal
                style={
                  { "--reveal-delay": `${index * 80}ms` } as CSSProperties
                }
                key={item.label}
              >
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={styles.recapSection}>
        <div className={styles.sectionGrid}>
          <div className={styles.recapIntro} data-competition-reveal>
            <h2 className={styles.sectionTitle}>Meet the 2026 awardees.</h2>
            <p>
              While the next challenge comes together, revisit the schools
              recognized in the Khan Academy Education Impact Challenge.
            </p>
          </div>
          <ul className={styles.recapList}>
            <li data-competition-reveal>
              <Link
                href="/2026-national-competition/results/khan-academy-challenge"
                className={styles.recapLink}
              >
                <span>
                  <span className={styles.recapLabel}>
                    Khan Academy Challenge results
                  </span>
                  <span className={styles.recapDetail}>
                    See the Top 10 schools and Top 4 awardees.
                  </span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className={styles.linkIcon}
                />
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section className={styles.contactSection}>
        <div className={styles.contactInner}>
          <h2 data-competition-reveal>Stay close to what&apos;s next.</h2>
          <div className={styles.contactActions} data-competition-reveal>
            <p>
              Follow Enactus Philippines for official challenge announcements
              and participation updates.
            </p>
            <div className={styles.actionLinks}>
              <a
                href="https://www.enactus.ph"
                className={styles.primaryLink}
              >
                Visit Enactus Philippines
                <ArrowUpRight aria-hidden="true" />
              </a>
              <a
                href="mailto:enactusph@enactus.org"
                className={styles.secondaryLink}
              >
                Contact the Secretariat
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <p>Enactus Philippines</p>
        <span>Khan Academy Education Impact Challenge 2027</span>
      </footer>

      <CompetitionAnimations />
    </main>
  );
}
