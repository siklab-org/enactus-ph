"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { CountryLeader } from "@/lib/leadership-data";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";

export function LeadershipCard({ person }: { person: CountryLeader }) {
  const card = (
    <article className="group relative flex h-full flex-col overflow-hidden border border-border/70 bg-background transition-transform duration-300 hover:-translate-y-1">
      <div className="relative aspect-[4/5] overflow-hidden bg-muted">
        <Image
          src={person.image}
          alt={person.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold leading-tight">{person.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {person.role}
        </p>
        {person.email && (
          <a
            href={`mailto:${person.email}`}
            className="mt-4 text-sm font-medium text-primary underline-offset-4 hover:underline"
            onClick={(event) => event.stopPropagation()}
          >
            {person.email}
          </a>
        )}
        {person.bio && (
          <div className="mt-auto flex items-end justify-between pt-6">
            <span className="text-sm font-semibold">Read bionote</span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </div>
        )}
      </div>
    </article>
  );

  if (!person.bio) {
    return card;
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <div
          role="button"
          tabIndex={0}
          className="h-full w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4"
          aria-label={`Read ${person.name}'s bionote`}
        >
          {card}
        </div>
      </DialogTrigger>
      <DialogContent className="max-h-[calc(100vh-2rem)] max-w-4xl overflow-hidden p-0 max-sm:max-w-[calc(100vw-2rem)]">
        <div className="grid md:grid-cols-[17rem_1fr]">
          <div className="relative min-h-72 md:min-h-[32rem]">
            <Image
              src={person.image}
              alt={person.name}
              fill
              sizes="(max-width: 768px) 100vw, 272px"
              className="object-cover object-top"
            />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent md:hidden" />
          </div>
          <div className="flex min-w-0 flex-col px-6 pb-6 pt-8 sm:px-8 sm:pb-8 md:pr-10 md:pt-10">
            <DialogTitle className="pr-8 text-3xl font-bold leading-tight">
              {person.name}
            </DialogTitle>
            <DialogDescription className="mt-3 max-w-xl text-sm leading-relaxed">
              {person.role}
            </DialogDescription>
            <div className="mt-6 h-px bg-border" />
            <ScrollArea className="mt-6 max-h-[44vh] pr-4 md:max-h-[22rem]">
              <p className="text-base leading-[1.75] text-muted-foreground">
                {person.bio}
              </p>
            </ScrollArea>
            {person.email && (
              <a
                href={`mailto:${person.email}`}
                className="mt-6 text-sm font-semibold text-primary underline-offset-4 hover:underline"
              >
                {person.email}
              </a>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
