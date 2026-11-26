import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { AnimatedSection } from "@/components/AnimatedSection";
import { countryLeaders } from "@/lib/leadership-data";
import { LeadershipCard } from "./LeadershipCard";

export const metadata: Metadata = {
  title: "Country Leadership",
  description:
    "The team leading Enactus Philippines — country staff.",
};

export default function CountryLeadership() {
  return (
    <div className="min-h-screen bg-background">
      {/* ─── HERO ─── */}
      <PageHero
        eyebrow="Country Leadership"
        title={
          <>
            The team behind
            <br />
            <span className="text-foreground/40">the movement.</span>
          </>
        }
        subtitle="The people building Enactus in the Philippines."
      />

      {/* ─── COUNTRY LEADERSHIP ─── */}
      <section className="border-b border-border/60 bg-muted/40">
        <AnimatedSection>
          <div className="shell py-16 md:py-24">
            <h2 className="max-w-3xl text-section font-bold">
              Country Leadership
            </h2>
            <div className="mt-2 font-mono text-sm  text-muted-foreground">
              The team behind the movement.
            </div>
            <div className="mt-12 grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {countryLeaders.map((person) => (
                <LeadershipCard key={person.name} person={person} />
              ))}
            </div>
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
}
