import React from "react";

/** One slow infinite strip of large text. Pauses via CSS when motion is switched off. */
export const Marquee: React.FC<{ items: string[] }> = ({ items }) => {
  const row = (key: string) => (
    <div key={key} className="flex shrink-0 items-center" aria-hidden={key === "b"}>
      {items.map((t, i) => (
        <React.Fragment key={i}>
          <span className="font-serif text-6xl md:text-8xl text-white/90 whitespace-nowrap px-8">{t}</span>
          <span className="text-accent text-4xl md:text-6xl px-4" aria-hidden="true">
            ✦
          </span>
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <div className="overflow-hidden border-y border-white/10 py-8 bg-slate-950 select-none" role="presentation">
      <div className="marquee-track flex w-max">
        {row("a")}
        {row("b")}
      </div>
    </div>
  );
};
