"use client";

import { useI18n } from "@/lib/i18n";

export default function Hero() {
  const { t } = useI18n();
  const { hero } = t;

  return (
    <section id="top" className="scroll-mt-20 px-6 pb-10 pt-14 sm:pt-16">
      <div className="mx-auto max-w-page">
        <p className="mb-[18px] font-mono text-xs uppercase tracking-wide text-muted dark:text-muted-2">
          {hero.tagline.split(" · ").map((part, i, arr) => (
            <span key={part}>
              {part}
              {i < arr.length - 1 && (
                <span className="mx-2 text-muted-2 dark:text-muted">·</span>
              )}
            </span>
          ))}
        </p>

        <h1 className="mb-3 font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl">
          {hero.name}
        </h1>
        <p className="mb-5 text-[15px] font-medium text-ink/70 dark:text-paper/70">
          {hero.role}
        </p>

        <ul className="mb-6 flex flex-wrap gap-2">
          {[hero.location, hero.years, hero.availability].map((item) => (
            <li
              key={item}
              className="rounded-full border border-border px-3 py-1 font-mono text-[11px] text-muted dark:border-white/15 dark:text-muted-2"
            >
              {item}
            </li>
          ))}
        </ul>

        {hero.paragraphs.map((p, i) => (
          <p
            key={i}
            className="mb-4 max-w-[60ch] text-[16px] leading-relaxed text-ink/80 dark:text-paper/80 last:mb-0"
          >
            {p}
          </p>
        ))}
      </div>
    </section>
  );
}
