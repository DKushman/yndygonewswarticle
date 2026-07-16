import Link from "next/link";
import { Body, SmallCap, Header, Crossword, Footer, EditorialFeature } from "../components/newspaper";
import { getArticle, formatDate } from "../data/articles";

export default function Home() {
  const frieze = getArticle("a-question-of-affordability")!;
  const century = getArticle("celebrating-a-century")!;

  return (
    <>
      <Header />

      {/* ===== BRAND HERO (not an article — an introduction to the brand) ===== */}
      <section className="mt-3 mb-4">
        {/* Giant headline — SVG stretches text to the exact full width of the screen */}
        <svg
          viewBox="0 0 1000 128"
          width="100%"
          preserveAspectRatio="xMidYMid meet"
          className="block w-full"
          aria-label="PURE CULTURE."
          role="img"
        >
          <text
            x="0"
            y="104"
            textLength="1000"
            lengthAdjust="spacingAndGlyphs"
            fill="currentColor"
            style={{
              fontFamily: "Archivo, sans-serif",
              fontWeight: 900,
              fontSize: "128px",
              letterSpacing: "-4px",
            }}
          >
            PURE CULTURE.
          </text>
        </svg>
      </section>

      <EditorialFeature />

      {/* ===== FIRST ARTICLE ===== */}
      <div className="mb-2 mt-4">
        <div className="mt-1.5">
          <SmallCap>{frieze.byline}</SmallCap>
        </div>
      </div>

      {/* MOBILE */}
      <div className="md:hidden">
        <p className="font-['Playfair_Display'] italic text-center text-foreground leading-[1.3] mb-3 text-[17px]">
          YNDYGO is not a newspaper. It only looks like one. It is a house for the things worth slowing down for — objects, editions, and the people who make them.
        </p>
        <Link href={`/article/${frieze.id}`}>
          <img
            src={frieze.hero}
            alt={frieze.headline}
            className="w-full h-52 object-cover mb-0.5"
            style={{ filter: "grayscale(100%) contrast(1.06) brightness(0.95)" }}
          />
        </Link>
        <p className="font-['Lato'] text-[7.5px] leading-[1.35] text-foreground/70 mb-2">{frieze.heroCaption}</p>
        <div className="[column-count:2] [column-gap:12px] [column-rule:1px_solid_rgba(0,0,0,0.15)]">
          {frieze.body.map((p, i) => (
            <Body key={i} text={p} />
          ))}
        </div>
        <Link
          href={`/article/${frieze.id}`}
          className="font-['Lato'] text-[8px] tracking-widest uppercase text-foreground/70 underline underline-offset-2"
        >
          Continue reading →
        </Link>
      </div>

      {/* DESKTOP: text | big image | text */}
      <div className="hidden md:grid md:grid-cols-[0.85fr_2.9fr_0.85fr] gap-2 mt-2">
        <div className="flex flex-col md:pr-1.5">
          <p className="font-['Playfair_Display'] italic text-center self-center text-foreground leading-[1.3] mb-2 text-[17px] sm:text-[19px]">
            YNDYGO is not a newspaper. It only looks like one. It is a house for the things worth slowing down for — objects, editions, and the people who make them.
          </p>
          {frieze.body.slice(0, 4).map((p, i) => (
            <Body key={i} text={p} />
          ))}
        </div>

        <div className="flex flex-col md:px-0.5">
          <Link href={`/article/${frieze.id}`} className="w-full flex-1 flex flex-col min-h-[380px]">
            <img
              src={frieze.hero}
              alt={frieze.headline}
              className="w-full flex-1 object-cover"
              style={{ filter: "grayscale(100%) contrast(1.06) brightness(0.95)" }}
            />
          </Link>
          <p className="font-['Lato'] text-[8px] leading-[1.4] text-foreground/70 mt-1">{frieze.heroCaption}</p>
        </div>

        <div className="flex flex-col md:pl-1.5">
          {frieze.body.slice(4).map((p, i) => (
            <Body key={i} text={p} />
          ))}
          <Link
            href={`/article/${frieze.id}`}
            className="font-['Lato'] text-[8px] tracking-widest uppercase text-foreground/70 underline underline-offset-2 mt-1"
          >
            Continue reading →
          </Link>
        </div>
      </div>

      {/* ===== CROSSWORD ===== */}
      <Crossword />

      {/* ===== SECOND ARTICLE ===== */}
      <div className="border-t-[3px] border-foreground mt-4" />
      <div className="border-t border-foreground mt-[2px] mb-3" />

      <div className="mb-2">
        <div className="font-['Lato'] text-[8px] tracking-[0.25em] uppercase text-foreground/70 mb-1">
          {century.section}
        </div>
        <Link href={`/article/${century.id}`}>
          <h2
            className="font-['Archivo'] font-extrabold text-foreground leading-[1.02] hover:underline decoration-1 underline-offset-2"
            style={{ fontSize: "clamp(24px, 4.5vw, 44px)" }}
          >
            {century.headline}
          </h2>
        </Link>
        <p
          className="font-['Playfair_Display'] italic text-foreground/90 leading-[1.1] mt-1"
          style={{ fontSize: "clamp(14px, 2.4vw, 24px)" }}
        >
          {century.subhead}
        </p>
        <div className="mt-1.5">
          <SmallCap>{century.byline}</SmallCap>
        </div>
      </div>

      {/* MOBILE */}
      <div className="md:hidden">
        <Link href={`/article/${century.id}`}>
          <img
            src={century.hero}
            alt={century.headline}
            className="w-full h-56 object-cover mb-0.5"
            style={{ filter: "contrast(1.03) saturate(1.02)" }}
          />
        </Link>
        <p className="font-['Lato'] text-[7.5px] leading-[1.35] text-foreground/70 mb-2">{century.heroCaption}</p>
        <div className="[column-count:2] [column-gap:12px] [column-rule:1px_solid_rgba(0,0,0,0.15)]">
          {century.body.map((p, i) => (
            <Body key={i} text={p} />
          ))}
        </div>
      </div>

      {/* DESKTOP: 4 columns */}
      <div className="hidden md:grid md:grid-cols-[1fr_1fr_1.6fr_1fr] gap-2">
        <div className="flex flex-col md:pr-1.5">
          {century.body.slice(0, 3).map((p, i) => (
            <Body key={i} text={p} />
          ))}
        </div>
        <div className="flex flex-col md:px-1">
          <img
            src={getArticle("a-drive-in-church-in-denmark")!.hero}
            alt="Archival view"
            className="w-full h-24 object-cover mb-1"
            style={{ filter: "grayscale(100%) contrast(1.06)" }}
          />
          <p className="font-['Lato'] text-[8px] leading-[1.4] text-foreground/70 mb-1.5">
            An archival view from the Museum of the City of New York&rsquo;s collection.
          </p>
          {century.body.slice(3, 5).map((p, i) => (
            <Body key={i} text={p} />
          ))}
        </div>
        <div className="flex flex-col md:px-1">
          <Link href={`/article/${century.id}`} className="w-full flex-1 flex flex-col min-h-[360px]">
            <img
              src={century.hero}
              alt={century.headline}
              className="w-full flex-1 object-cover"
              style={{ filter: "contrast(1.03) saturate(1.02)" }}
            />
          </Link>
          <p className="font-['Lato'] text-[8px] leading-[1.4] text-foreground/70 mt-1">{century.heroCaption}</p>
        </div>
        <div className="flex flex-col md:pl-1.5">
          {century.body.slice(5).map((p, i) => (
            <Body key={i} text={p} />
          ))}
          <span className="font-['Lato'] text-[7.5px] uppercase tracking-widest text-foreground/60 mt-1">
            {formatDate(century.dateISO)}
          </span>
        </div>
      </div>

      <Footer />
    </>
  );
}
