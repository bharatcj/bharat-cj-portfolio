import { marqueeTech } from "@/data/skills";

function Row({ items, reverse }: { items: string[]; reverse?: boolean }) {
  return (
    <div className="marquee marquee-mask overflow-hidden">
      <div
        className="marquee-track"
        style={reverse ? { animationDirection: "reverse", animationDuration: "64s" } : undefined}
      >
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1 ? true : undefined}
            className="flex shrink-0 items-center"
          >
            {items.map((t) => (
              <li
                key={`${copy}-${t}`}
                className={`mono flex items-center gap-6 px-3 text-[0.78rem] tracking-[0.18em] uppercase ${
                  reverse ? "text-ink-faint" : "text-ink-muted"
                }`}
              >
                <span className="transition-colors duration-300 hover:text-emerald-300">{t}</span>
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-emerald-400/50" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function Marquee() {
  const half = Math.ceil(marqueeTech.length / 2);
  const first = marqueeTech.slice(0, half);
  const second = marqueeTech.slice(half);
  return (
    <section aria-label="Technologies I work with" className="relative border-y border-line py-5">
      <div className="flex flex-col gap-4">
        <Row items={first} />
        <Row items={second} reverse />
      </div>
    </section>
  );
}
