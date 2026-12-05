import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { AnimatedSection } from "@/components/AnimatedSection";
import {
  Building2,
  ChevronRight,
  Globe,
  GraduationCap,
  HeartHandshake,
  Lightbulb,
  Sparkles,
  Target,
  Users,
  Waypoints,
  ClipboardList,
  ScrollText,
  Route,
  ArrowUpRight,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import styles from "./faculty-development.module.css";

export const metadata: Metadata = {
  title: "Faculty Development Program | Enactus Philippines",
  description:
    "The Enactus Philippines Faculty Fellows Program returns in 2027. Program dates and application details are coming soon.",
};

const objectives = [
  {
    icon: Users,
    title: "National Educator Pool",
    body: "Develop a national pool of entrepreneurial educators and innovation champions.",
  },
  {
    icon: Lightbulb,
    title: "Faculty Mentorship",
    body: "Strengthen faculty competencies in mentoring student-led innovation and entrepreneurship initiatives.",
  },
  {
    icon: Target,
    title: "Sustainable Development",
    body: "Deepen understanding of sustainable development, systems thinking, and social impact creation.",
  },
  {
    icon: ClipboardList,
    title: "Practical Tools",
    body: "Equip educators with practical tools for project design, implementation, measurement, and storytelling.",
  },
  {
    icon: HeartHandshake,
    title: "Community of Practice",
    body: "Build a community of practice among educators committed to innovation-driven and impact-oriented education.",
  },
  {
    icon: Building2,
    title: "Ecosystem Readiness",
    body: "Prepare faculty to establish, support, and sustain Enactus teams and innovation ecosystems within their institutions.",
  },
  {
    icon: Globe,
    title: "Thought Leadership",
    body: "Position educators as thought leaders and advocates for entrepreneurship, innovation, and sustainable development in higher education.",
  },
];

const inauguralSessions = [
  "Sustainability and Social Impact",
  "Design Thinking and Social Innovation",
  "Mentoring Student Innovators and Building High-Performing Teams",
];

const participants = [
  "Current Enactus Faculty Advisors",
  "Prospective Faculty Advisors",
  "Entrepreneurship Educators",
  "Social Innovation & Sustainability Educators",
  "Student Affairs & Leadership Formation Personnel",
  "University Extension & Community Engagement Officers",
  "Innovation & Incubation Center Personnel",
  "Academic Administrators in Innovation & Entrepreneurship",
];

const deliverables = [
  {
    icon: ScrollText,
    title: "Leadership Reflection",
    body: "Personal reflection on entrepreneurial leadership and innovation.",
  },
  {
    icon: Route,
    title: "Faculty Mentorship Action Plan",
    body: "Strategy for mentoring students and supporting innovation initiatives.",
  },
  {
    icon: Waypoints,
    title: "Institutional Innovation & Enactus Development Roadmap",
    body: "A practical plan for strengthening innovation, entrepreneurship, and/or Enactus engagement within your institution.",
  },
];

const frameworkStages = [
  { label: "Inspire", color: "bg-primary" },
  { label: "Discover", color: "bg-amber-400" },
  { label: "Design", color: "bg-emerald-400" },
  { label: "Lead", color: "bg-blue-400" },
  { label: "Impact", color: "bg-violet-400" },
  { label: "Elevate", color: "bg-rose-400" },
];

const competencies = [
  "Entrepreneurship and Innovation",
  "Design Thinking and Systems Thinking",
  "Sustainable Development and Social Impact",
  "Project Development and Impact Measurement",
  "Mentorship and Student Leadership Development",
  "Community Engagement and Partnership Building",
  "Future-Ready Higher Education Practices",
];

export default function FacultyDevelopment() {
  return (
    <div className="min-h-screen bg-background">
      {/* ─── HERO ─── */}
      <PageHero
        eyebrow="Faculty Development"
        title={
          <>
            Faculty Fellows
            <br />
            <span className="text-foreground/40">Program 2027</span>
          </>
        }
        subtitle="Leading Innovation, Entrepreneurship, and Social Impact in Higher Education"
      />

      {/* ─── 2027 PROGRAM TEASER ─── */}
      <section className="relative overflow-hidden bg-secondary text-secondary-foreground">
        <div className="absolute inset-0 grid-bg opacity-[0.06]" aria-hidden />
        <div className="shell py-12 md:py-16">
          <AnimatedSection>
            <div className="flex flex-col items-center gap-8 text-center md:flex-row md:justify-between md:text-left">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-secondary-foreground/60">
                  · The next cohort is coming in 2027
                </div>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
                  A new year of educator-led impact
                </h2>
                <p className="mt-2 max-w-lg text-secondary-foreground/80">
                  We&apos;re preparing the next Faculty Fellows Program.
                  Application dates and program details will be announced once
                  they are confirmed.
                </p>
              </div>
              <Link
                href="/contact"
                className="group inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90"
              >
                Ask about 2027 updates
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </AnimatedSection>
        </div>
        <div className="absolute bottom-0 left-0 h-8 w-1/4 yellow-slash" aria-hidden />
      </section>

      {/* ─── ABOUT ENACTUS ─── */}
      <section className="border-b border-border/60">
        <AnimatedSection>
          <div className="shell py-16 md:py-24">
            <div className="grid items-center gap-12 md:grid-cols-2">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                  · About Enactus
                </div>
                <h2 className="mt-4 text-section font-semibold leading-tight tracking-tight">
                  A global platform for{" "}
                  <span className="text-foreground/50">social innovation.</span>
                </h2>
                <p className="mt-8 text-body leading-relaxed text-muted-foreground">
                  ENACTUS is a global social innovation and entrepreneurial
                  education platform that engages university students in developing
                  impactful solutions through innovation and business. Following
                  its 2026 national relaunch, Enactus Philippines is rebuilding
                  its community of student teams, faculty advisors, and partners
                  across the country.
                </p>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src="https://enactus.org/wp-content/uploads/2025/05/54066342782_620bbcac57_c-e1746800647500.jpg"
                  alt="Enactus students collaborating on social innovation projects"
                  fill
                  className={`object-cover ${styles.idleImage}`}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* ─── BACKGROUND & RATIONALE ─── */}
      <section className="border-b border-border/60 bg-muted/30">
        <AnimatedSection>
          <div className="shell py-16 md:py-24">
            <div className="mx-auto max-w-3xl">
              <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                · Background &amp; Rationale
              </div>
              <h2 className="mt-4 text-section font-semibold leading-tight tracking-tight">
                Beyond teaching business.
                <br />
                <span className="text-foreground/50">
                  Building educator-leaders.
                </span>
              </h2>
              <div className="mt-8 space-y-5 text-body leading-relaxed text-muted-foreground">
                <p>
                  Entrepreneurship education now goes beyond business concepts
                  and requires educators who can foster innovation, mentor
                  leaders, and build partnerships that create real social and
                  economic impact.
                </p>
                <p>
                  Building on its 2026 national relaunch, Enactus Philippines
                  needs strong faculty leadership to anchor student teams. Faculty
                  Advisors play multiple roles including educators, mentors,
                  ecosystem builders, institutional champions, and innovation
                  catalysts. Their role extends beyond supervising competitions
                  and activities.
                </p>
                <p>
                  The Enactus Philippines Faculty Fellows Program is a
                  leadership and professional development fellowship for
                  educators, building competencies that strengthen faculty not
                  only in Enactus methodologies but in their broader role as
                  leaders of innovation and change in their institutions and
                  communities.
                </p>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* ─── COMPETENCIES ─── */}
      <section className="border-b border-border/60">
        <AnimatedSection>
          <div className="shell py-16 md:py-24">
            <div className="mx-auto max-w-3xl text-center">
              <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                · Competency Areas
              </div>
              <h2 className="mt-4 text-section font-semibold leading-tight tracking-tight">
                What the Fellowship builds
              </h2>
            </div>
            <div className="mt-10 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {competencies.map((c) => (
                <div
                  key={c}
                  className="rounded-xl border border-border/60 bg-background p-4 text-sm font-medium leading-snug transition-colors hover:border-primary/40 hover:bg-muted/50"
                >
                  {c}
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* ─── OBJECTIVES ─── */}
      <section className="border-b border-border/60 bg-muted/30">
        <AnimatedSection>
          <div className="shell py-16 md:py-24">
            <div className="mx-auto max-w-3xl text-center">
              <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                · Program Goals
              </div>
              <h2 className="mt-4 text-section font-semibold leading-tight tracking-tight">
                What the Fellowship aims to achieve
              </h2>
            </div>
            <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border/60 bg-border md:grid-cols-3 lg:grid-cols-4">
              {objectives.map((obj) => (
                <div
                  key={obj.title}
                  className="group relative bg-background p-8 transition-all duration-200 hover:-translate-y-0.5 hover:bg-secondary hover:text-secondary-foreground hover:shadow-md"
                >
                  <obj.icon
                    className="h-5 w-5 text-primary"
                    strokeWidth={1.5}
                  />
                  <h3 className="mt-6 text-subsection font-semibold leading-tight">
                    {obj.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed opacity-80">
                    {obj.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* ─── 2027 FELLOWSHIP PREVIEW ─── */}
      <section className="border-b border-border/60">
        <AnimatedSection>
          <div className="shell py-16 md:py-24">
            <div className="mx-auto max-w-3xl">
              <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                · 2027 Fellowship Preview
              </div>
              <h2 className="mt-4 text-section font-semibold leading-tight tracking-tight">
                The next cohort is on the horizon.
              </h2>
              <p className="mt-5 max-w-2xl text-body leading-relaxed text-muted-foreground">
                The 2027 program is in development. Application dates, learning
                format, and cohort activities will be shared when confirmed.
              </p>
            </div>

            <div
              className="mt-10 grid gap-4 md:grid-cols-3"
            >
              <AnimatedSection className={styles.teaserReveal}>
                <Card className="h-full border-border/60">
                  <CardHeader>
                    <CardTitle className="text-subsection">
                      Applications
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      The application window and eligibility details will be
                      announced with the 2027 call for fellows.
                    </p>
                  </CardContent>
                </Card>
              </AnimatedSection>
              <AnimatedSection className={styles.teaserReveal}>
                <Card className="h-full border-border/60">
                  <CardHeader>
                    <CardTitle className="text-subsection">
                      Learning format
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      Session dates and delivery format are still to be
                      confirmed. Check back for the full program outline.
                    </p>
                  </CardContent>
                </Card>
              </AnimatedSection>
              <AnimatedSection className={styles.teaserReveal}>
                <Card className="h-full border-border/60">
                  <CardHeader>
                    <CardTitle className="text-subsection">
                      Cohort experience
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      The next announcement will share what fellows can expect
                      from the 2027 learning community.
                    </p>
                  </CardContent>
                </Card>
              </AnimatedSection>
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* ─── FIRST COHORT ─── */}
      <section
        id="first-cohort"
        className="border-b border-border/60 bg-muted/30"
      >
        <AnimatedSection>
          <div className="shell py-16 md:py-24">
            <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                  · First Cohort · 2026
                </div>
                <h2 className="mt-4 text-section font-semibold leading-tight tracking-tight">
                  The first cohort, in action
                </h2>
                <p className="mt-6 text-body leading-relaxed text-muted-foreground">
                  Across three virtual sessions, the inaugural fellows explored
                  sustainability and social impact, design thinking and social
                  innovation, and mentoring student innovators. The cohort was
                  formally recognized at the Enactus Philippines National
                  Relaunch Ceremony.
                </p>
                <Link
                  href="/faculty-fellows"
                  className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
                >
                  Meet the inaugural fellows
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>

              <div>
                <h3 className="text-subsection font-semibold">
                  What the cohort explored
                </h3>
                <ul className="mt-6 divide-y divide-border/60">
                  {inauguralSessions.map((session) => (
                    <li
                      key={session}
                      className="py-5 first:pt-0 last:pb-0"
                    >
                      <p className="text-base font-semibold leading-snug">
                        {session}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* ─── LEARNING FRAMEWORK ─── */}
      <section className="border-b border-border/60 bg-secondary text-secondary-foreground">
        <div className="absolute inset-0 grid-bg opacity-[0.04]" aria-hidden />
        <AnimatedSection>
          <div className="relative shell py-16 md:py-24">
            <div className="mx-auto max-w-3xl text-center">
              <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-secondary-foreground/60">
                · Learning Framework
              </div>
              <h2 className="mt-4 text-section font-semibold leading-tight tracking-tight">
                The Enactus Impact Journey
              </h2>
              <p className="mt-4 text-secondary-foreground/80">
                Transformative educators first develop their own capacities
                before empowering students to create meaningful change.
              </p>
            </div>
            <div className="mt-12 flex flex-wrap justify-center gap-3 md:gap-4">
              {frameworkStages.map((stage, i) => (
                <div
                  key={stage.label}
                  className={`${styles.idleStage} flex items-center gap-3 md:gap-4`}
                  style={{ animationDelay: `${i * -0.55}s` }}
                >
                  <div className="flex items-center gap-2 rounded-full bg-secondary-foreground/10 px-4 py-2.5 backdrop-blur-sm">
                    <span
                      className={`inline-block h-2.5 w-2.5 rounded-full ${stage.color}`}
                    />
                    <span className="text-sm font-semibold uppercase tracking-wider">
                      {stage.label}
                    </span>
                  </div>
                  {i < frameworkStages.length - 1 && (
                    <ChevronRight className="hidden h-4 w-4 text-secondary-foreground/30 md:block" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* ─── TARGET PARTICIPANTS ─── */}
      <section className="border-b border-border/60">
        <AnimatedSection>
          <div className="shell py-16 md:py-24">
            <div className="mx-auto max-w-3xl">
              <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                · Target Participants
              </div>
              <h2 className="mt-4 text-section font-semibold leading-tight tracking-tight">
                Who should apply
              </h2>
            </div>
            <div className="mt-10 flex flex-wrap gap-2.5">
              {participants.map((p) => (
                <Badge
                  key={p}
                  variant="secondary"
                  className="rounded-full px-4 py-2 text-sm font-medium"
                >
                  {p}
                </Badge>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* ─── DELIVERABLES ─── */}
      <section className="border-b border-border/60 bg-muted/30">
        <AnimatedSection>
          <div className="shell py-16 md:py-24">
            <div className="mx-auto max-w-3xl text-center">
              <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                · Fellowship Deliverables
              </div>
              <h2 className="mt-4 text-section font-semibold leading-tight tracking-tight">
                What you will produce
              </h2>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {deliverables.map((d) => (
                <Card
                  key={d.title}
                  className="border-border/60 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <CardHeader>
                    <d.icon
                      className="h-5 w-5 text-primary"
                      strokeWidth={1.5}
                    />
                    <CardTitle className="mt-4 text-sm leading-snug">
                      {d.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {d.body}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* ─── RECOGNITION & POST-FELLOWSHIP ─── */}
      <section className="border-b border-border/60">
        <AnimatedSection>
          <div className="shell py-16 md:py-24">
            <div className="mx-auto grid gap-12 md:grid-cols-2 md:gap-16">
              {/* Recognition */}
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                  · Recognition
                </div>
                <h2 className="mt-4 text-2xl font-semibold leading-tight tracking-tight md:text-3xl">
                  Fellowship completion and recognition
                </h2>
                <div className="mt-6 space-y-4">
                  <div className="flex gap-3">
                    <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/20">
                      <Sparkles className="h-3.5 w-3.5 text-primary" />
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      Certificate of Fellowship Completion
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/20">
                      <GraduationCap className="h-3.5 w-3.5 text-primary" />
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      Formal conferral of the title{" "}
                      <strong className="text-foreground">
                        Enactus Philippines Faculty Fellow (EPFF)
                      </strong>{" "}
                      at the Enactus Philippines National Relaunch Ceremony
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/20">
                      <Users className="h-3.5 w-3.5 text-primary" />
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      Induction into the{" "}
                      <strong className="text-foreground">
                        Enactus Philippines Faculty Fellows Network
                      </strong>
                    </p>
                  </div>
                </div>
              </div>

              {/* Post-Fellowship */}
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                  · Post-Fellowship Engagement
                </div>
                <h2 className="mt-4 text-2xl font-semibold leading-tight tracking-tight md:text-3xl">
                  Network benefits
                </h2>
                <ul className="mt-6 space-y-3">
                  {[
                    "Access to future learning sessions",
                    "Invitations to national Enactus activities",
                    "Faculty roundtables and forums",
                    "Mentorship opportunities",
                    "Collaborative research and innovation initiatives",
                    "Priority participation in advanced fellowships",
                    "Opportunities to serve as speakers, mentors, judges, and resource persons",
                  ].map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3">
                      <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <span className="text-sm leading-relaxed text-muted-foreground">
                        {benefit}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* ─── LONG-TERM VISION ─── */}
      <section className="border-b border-border/60 bg-muted/30">
        <AnimatedSection>
          <div className="shell py-16 md:py-24">
            <div className="mx-auto max-w-3xl text-center">
              <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                · Long-Term Vision
              </div>
              <h2 className="mt-4 text-section font-semibold leading-tight tracking-tight">
                The country&apos;s premier fellowship for
                <br />
                <span className="text-foreground/50">
                  entrepreneurial educators.
                </span>
              </h2>
              <p className="mt-6 text-body leading-relaxed text-muted-foreground">
                Over time, the program aims to develop a nationwide community of
                faculty leaders capable of transforming universities into hubs
                of innovation, entrepreneurship, and societal impact while
                strengthening the long-term sustainability and growth of the
                Enactus movement in the Philippines.
              </p>
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* ─── FINAL CTA ─── */}
      <section className="relative overflow-hidden bg-secondary text-secondary-foreground">
        <div className="absolute inset-0 grid-bg opacity-[0.06]" aria-hidden />
        <AnimatedSection>
          <div className="relative shell flex flex-col items-center py-16 md:py-24 text-center">
            <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-secondary-foreground/60">
              · Faculty Fellows Program 2027
            </div>
            <h2 className="mt-4 max-w-2xl text-hero font-semibold leading-[1.05] tracking-tight">
              Interested in the next cohort?
              <br />
              <span className="text-primary">Stay connected.</span>
            </h2>
            <p className="mt-5 max-w-xl text-secondary-foreground/75">
              Follow Enactus Philippines for the official 2027 application
              announcement and program details.
            </p>
            <Link
              href="/contact"
              className="group mt-8 inline-flex h-14 items-center gap-3 rounded-full bg-primary px-8 text-base font-semibold text-primary-foreground transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90"
            >
              Contact Enactus Philippines
              <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </AnimatedSection>
        <div className="absolute bottom-0 left-0 h-12 w-1/3 yellow-slash" aria-hidden />
      </section>
    </div>
  );
}
