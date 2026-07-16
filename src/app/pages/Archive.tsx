import Link from "next/link";
import { Header, Footer } from "../components/newspaper";
import { ARTICLES, formatDate, type Article } from "../data/articles";

// Vary image heights a touch to get a natural magazine/masonry rhythm.
const HEIGHTS = ["h-44", "h-56", "h-40", "h-64", "h-48", "h-52"];

function MagazineCard({ a, i }: { a: Article; i: number }) {
  return (
    <Link
      href={`/article/${a.id}`}
      className="group block break-inside-avoid mb-6"
    >
      <div className="overflow-hidden">
        <img
          src={a.hero}
          alt={a.headline}
          className={`w-full ${HEIGHTS[i % HEIGHTS.length]} object-cover transition-transform duration-500 group-hover:scale-[1.03]`}
          style={{ filter: a.heroColor ? "contrast(1.02) saturate(1.03)" : "grayscale(100%) contrast(1.05)" }}
        />
      </div>
      <div className="pt-2">
        <div className="font-['Lato'] text-[7.5px] tracking-[0.2em] uppercase text-foreground/55 mb-1">
          {a.section} · {formatDate(a.dateISO)}
        </div>
        <h3
          className="font-['Archivo'] font-extrabold text-foreground leading-[1.12] mb-1 group-hover:underline decoration-1 underline-offset-2"
          style={{ fontSize: "clamp(16px, 1.9vw, 22px)" }}
        >
          {a.headline}
        </h3>
        <p className="font-['Libre_Baskerville'] text-[11px] leading-[1.5] text-foreground/80">
          {a.dek}
        </p>
        <div className="font-['Lato'] text-[7.5px] tracking-widest uppercase text-foreground/55 mt-1.5">
          {a.byline}
        </div>
      </div>
    </Link>
  );
}

export default function Archive() {
  // newest first
  const sorted = [...ARTICLES].sort((a, b) => (a.dateISO < b.dateISO ? 1 : -1));

  return (
    <>
      <Header />

      {/* Section title */}
      <div className="flex items-center gap-3 mt-5 mb-6">
        <div className="border-t-[2px] border-foreground flex-1" />
        <h2
          className="font-['Archivo'] font-extrabold uppercase tracking-tight text-foreground text-center whitespace-nowrap"
          style={{ fontSize: "clamp(20px, 3vw, 34px)" }}
        >
          All Articles
        </h2>
        <div className="border-t-[2px] border-foreground flex-1" />
      </div>

      {/* Magazine masonry grid */}
      <div className="[column-count:1] sm:[column-count:2] lg:[column-count:3] xl:[column-count:4] [column-gap:28px]">
        {sorted.map((a, i) => (
          <MagazineCard key={a.id} a={a} i={i} />
        ))}
      </div>

      <Footer />
    </>
  );
}
