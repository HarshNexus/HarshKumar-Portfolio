import React from "react";
import { SplitHeading } from "./SplitHeading";
import { Reveal } from "./Reveal";

interface Props {
  index: string; // "01"
  label: string; // "ABOUT"
  title: string;
  subtitle?: string;
}

export const SectionHeader: React.FC<Props> = ({ index, label, title, subtitle }) => (
  <header className="mb-14 md:mb-20">
    <Reveal self className="flex items-center gap-4 mb-8">
      <span className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
        {index} / {label}
      </span>
      <span className="h-px flex-1 bg-white/10" />
    </Reveal>
    <SplitHeading text={title} className="font-serif text-5xl md:text-7xl text-white leading-[1.02]" />
    {subtitle && (
      <Reveal self delay={0.25} className="mt-6">
        <p className="text-lg text-gray-400 max-w-2xl">{subtitle}</p>
      </Reveal>
    )}
  </header>
);
