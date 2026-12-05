import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, TriangleAlert } from "lucide-react";

export const metadata: Metadata = {
  title: "Competitions | Enactus Philippines",
  description:
    "Enactus Philippines competitions — from the Core Competition to the Early Stage Collaboration Track. Find your path to compete, collaborate, and create impact.",
};

const coreHighlights = [
  "13 comprehensive sections",
  "Real-world project examples",
  "Impact definitions and measurement",
  "FAQ with 15 common questions",
];

const earlyStageHighlights = [
  "Designed for first- and second-year teams",
  "Structured mentorship and workshops",
  "Six award categories",
  "A pathway to the Main Competition",
];

export default function CompetitionsLanding() {
  return (
    <main className="bg-white text-foreground">
      <section
        aria-labelledby="competitions-title"
        className="py-12 sm:py-16 lg:py-20"
      >
        <div className="shell">
          <h1
            id="competitions-title"
            className="whitespace-nowrap text-[clamp(2.6rem,10.8vw,11rem)] font-bold leading-[0.92] tracking-[-0.065em]"
          >
            Competitions
          </h1>
          <div className="mt-10 grid gap-8 sm:mt-14 sm:grid-cols-12 sm:items-end lg:mt-20">
            <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground sm:col-span-8 sm:text-xl lg:text-2xl">
              Two ways for Filipino student teams to turn entrepreneurial
              projects into measurable impact.
            </p>
            <Link
              href="#tracks"
              className="inline-flex min-h-12 w-fit items-center gap-3 bg-foreground px-6 py-3 text-sm font-semibold text-background transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:col-span-4 sm:justify-self-end"
            >
              Explore the tracks
              <ArrowDown aria-hidden="true" size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section
        id="tracks"
        aria-labelledby="core-title"
        className="scroll-mt-20 bg-[#17263b] text-white"
      >
        <div className="shell grid gap-10 py-12 sm:py-16 lg:grid-cols-12 lg:items-center lg:gap-14 lg:py-20">
          <div className="lg:col-span-5">
            <h2
              id="core-title"
              className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
            >
              Core Competition
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
              The complete guide to the Enactus Core Competition: judging
              criteria, presentation format, reporting requirements, and
              preparation for the National Competition and Enactus World Cup.
            </p>
            <p className="mt-5 flex items-center gap-2 text-sm font-semibold text-primary">
              <TriangleAlert aria-hidden="true" size={17} />
              On hold for Philippines 2026
            </p>
            <ul className="mt-6 grid gap-x-6 gap-y-3 text-sm leading-relaxed text-white/80 sm:grid-cols-2">
              {coreHighlights.map((item) => (
                <li key={item} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                  />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/competitions/handbook"
              className="group mt-8 inline-flex min-h-12 items-center gap-3 bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              View the Core Competition guide
              <ArrowRight
                aria-hidden="true"
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
          <div className="grid h-64 min-w-0 grid-cols-[1.4fr_1fr] gap-3 sm:h-96 lg:col-span-7 lg:h-[560px] lg:gap-4">
            <div className="relative min-w-0 overflow-hidden">
              <Image
                src="/summit-photos/5.jpg"
                alt="An Enactus student presents a sustainability project on stage"
                fill
                sizes="(min-width: 1024px) 38vw, 56vw"
                className="object-cover"
              />
            </div>
            <div className="relative min-w-0 overflow-hidden">
              <Image
                src="/summit-photos/4.jpg"
                alt="Competition participants listen to a presentation"
                fill
                sizes="(min-width: 1024px) 28vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="early-stage-title"
        className="bg-primary text-primary-foreground"
      >
        <div className="shell grid gap-10 py-12 sm:py-16 lg:grid-cols-12 lg:items-center lg:gap-14 lg:py-20">
          <div className="order-2 grid h-64 min-w-0 grid-cols-[1.4fr_1fr] gap-3 sm:h-96 lg:order-1 lg:col-span-7 lg:h-[560px] lg:gap-4">
            <div className="relative min-w-0 overflow-hidden">
              <Image
                src="/summit-photos/9.jpg"
                alt="Three Enactus participants pose with an award on stage"
                fill
                sizes="(min-width: 1024px) 38vw, 56vw"
                className="object-cover"
              />
            </div>
            <div className="relative min-w-0 overflow-hidden">
              <Image
                src="/summit-photos/10.jpg"
                alt="Student teams gather on stage during the competition awards"
                fill
                sizes="(min-width: 1024px) 28vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="order-1 lg:order-2 lg:col-span-5">
            <h2
              id="early-stage-title"
              className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
            >
              Early Stage Track
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-primary-foreground/80 sm:text-lg">
              A supportive competition for emerging Enactus teams to gain
              experience, learn with mentors, and build toward the Main
              Competition.
            </p>
            <ul className="mt-6 grid gap-x-6 gap-y-3 text-sm leading-relaxed sm:grid-cols-2">
              {earlyStageHighlights.map((item) => (
                <li key={item} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-primary-foreground"
                  />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/competitions/early-stage-collaboration"
              className="group mt-8 inline-flex min-h-12 items-center gap-3 bg-foreground px-6 py-3 text-sm font-semibold text-background transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
            >
              View Early Stage Track
              <ArrowRight
                aria-hidden="true"
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
