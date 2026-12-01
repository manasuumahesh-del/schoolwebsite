import clsx from "clsx";
import { Reveal } from "./Reveal";

export function CrestRule({ className }: { className?: string }) {
  return (
    <span className={clsx("crest-rule", className)} aria-hidden>
      <span /><span /><span />
    </span>
  );
}

export function SectionHeading({
  kicker, title, intro, align = "left", tone = "light", id,
}: {
  kicker?: string; title: string; intro?: string; align?: "left" | "center"; tone?: "light" | "dark"; id?: string;
}) {
  const center = align === "center";
  return (
    <Reveal className={clsx("mb-12 md:mb-16", center && "mx-auto text-center")}>
      {kicker && (
        <p className={clsx("mb-3 text-[15px] font-semibold", tone === "dark" ? "text-gold-300" : "text-gold-600")}>
          {kicker}
        </p>
      )}
      <h2
        id={id}
        className={clsx(
          "font-display text-[2.1rem] leading-[1.1] tracking-tight md:text-5xl text-balance",
          tone === "dark" ? "text-white" : "text-navy-900",
          center && "mx-auto max-w-3xl",
        )}
      >
        {title}
      </h2>
      <CrestRule className={clsx("mt-5", center && "mx-auto")} />
      {intro && (
        <p className={clsx("mt-6 text-lg leading-relaxed text-pretty max-w-[62ch]", tone === "dark" ? "text-navy-100/80" : "text-navy-700/80", center && "mx-auto")}>
          {intro}
        </p>
      )}
    </Reveal>
  );
}
