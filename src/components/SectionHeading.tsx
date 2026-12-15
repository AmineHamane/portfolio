"use client";

import { Reveal } from "./Reveal";
import { Eyebrow } from "./ui";

export function SectionHeading({ eyebrow, heading, sub }: { eyebrow: string; heading: string; sub?: string }) {
  return (
    <Reveal className="mb-10 max-w-2xl sm:mb-12">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-fg sm:text-4xl md:text-[2.6rem] md:leading-[1.1]">
        {heading}
      </h2>
      {sub && <p className="mt-4 text-base leading-relaxed text-fg-muted sm:text-lg">{sub}</p>}
    </Reveal>
  );
}
