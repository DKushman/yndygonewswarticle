import Link from "next/link";
import { Body, SmallCap, Header, Footer, EditorialFeature, ArticleHero } from "../components/newspaper";
import { getArticle } from "../data/articles";

const NYT_HEADLINE =
  "font-['Archivo'] font-extrabold uppercase text-foreground leading-[1.02] tracking-[-0.01em]";

export default function Home() {
  const lead = getArticle("a-question-of-affordability")!;
  const belowWide = getArticle("celebrating-a-century")!;
  const belowNarrow = getArticle("a-drive-in-church-in-denmark")!;

  return (
    <>
      <Header />

      {/* ===== MOBILE ===== */}
      <div className="md:hidden mt-4">
        <div className="mb-2">
          <SmallCap>{lead.byline}</SmallCap>
        </div>

        <Link href={`/article/${lead.id}`}>
          <ArticleHero
            hero={lead.hero}
            heroVideo={lead.heroVideo}
            alt={lead.headline}
            className="w-full h-52 object-cover mb-0.5"
          />
        </Link>
        <p className="font-['Lato'] text-[7.5px] leading-[1.35] text-foreground/70 mb-3">{lead.heroCaption}</p>

        <Link href={`/article/${lead.id}`} className="block mb-2">
          <h1 className={`${NYT_HEADLINE} text-[22px] mb-1.5`}>{lead.headline}</h1>
          {lead.kicker && (
            <p className="font-['Playfair_Display'] italic text-foreground/85 text-[14px] leading-[1.25]">
              {lead.kicker}
            </p>
          )}
        </Link>

        <div className="[column-count:2] [column-gap:12px] [column-rule:1px_solid_rgba(0,0,0,0.15)] mb-4">
          {lead.body.map((p, i) => (
            <Body key={i} text={p} />
          ))}
        </div>

        <div className="border-t border-foreground pt-3 grid grid-cols-1 gap-4 mb-2">
          <div className="min-w-0">
            <Link href={`/article/${belowWide.id}`}>
              <h2 className={`${NYT_HEADLINE} text-[13px] mb-1`}>{belowWide.headline}</h2>
              {belowWide.subhead && (
                <p className="font-['Playfair_Display'] italic text-foreground/80 text-[11px] leading-[1.25] mb-1.5">
                  {belowWide.subhead}
                </p>
              )}
            </Link>
            <p className="font-['Lato'] text-[7px] tracking-widest uppercase text-foreground/50 mb-1">
              {belowWide.byline}
            </p>
            <div className="text-justify">
              {belowWide.body.slice(0, 3).map((p, i) => (
                <Body key={i} text={p} />
              ))}
            </div>
          </div>
          <div className="min-w-0 border-t border-foreground/20 pt-3">
            <Link href={`/article/${belowNarrow.id}`}>
              <h2 className={`${NYT_HEADLINE} text-[13px] mb-1`}>{belowNarrow.headline}</h2>
            </Link>
            <p className="font-['Lato'] text-[7px] tracking-widest uppercase text-foreground/50 mb-1">
              {belowNarrow.byline}
            </p>
            <div>
              {belowNarrow.body.slice(0, 2).map((p, i) => (
                <Body key={i} text={p} />
              ))}
            </div>
          </div>
        </div>

        <Link
          href={`/article/${lead.id}`}
          className="font-['Lato'] text-[8px] tracking-widest uppercase text-foreground/70 underline underline-offset-2"
        >
          Continue reading →
        </Link>
      </div>

      {/* ===== DESKTOP ===== */}
      <div className="hidden md:grid md:grid-cols-3 md:mt-3 md:items-start">
        {/* Left stack · cols 1–2 — video then articles, no row-height gap */}
        <div className="col-span-2 flex flex-col min-w-0">
          <figure className="m-0 border-none pr-2 pb-1.5 pt-2">
            <Link href={`/article/${lead.id}`} className="block w-full">
              <ArticleHero
                hero={lead.hero}
                heroVideo={lead.heroVideo}
                alt={lead.headline}
                className="w-full h-auto block"
              />
            </Link>
            <figcaption className="font-['Lato'] text-[8px] leading-[1.4] text-foreground/70 mt-1">
              {lead.heroCaption}
            </figcaption>
          </figure>

          <section className="pr-2 pt-1.5 pb-0 grid grid-cols-3 gap-0 items-start">
            <article className="col-span-2 min-w-0 pr-2 border-0">
              <Link href={`/article/${belowWide.id}`} className="block mb-1">
                <h2 className={`${NYT_HEADLINE} text-[clamp(11px,1.3vw,16px)] leading-[1.05]`}>
                  {belowWide.headline}
                </h2>
                {belowWide.subhead && (
                  <p className="font-['Playfair_Display'] italic text-foreground/75 text-[10px] leading-[1.2] mt-0.5">
                    {belowWide.subhead}
                  </p>
                )}
              </Link>
              <p className="font-['Lato'] text-[7px] tracking-widest uppercase text-foreground/50 mb-1">
                {belowWide.byline}
              </p>
              <div className="text-justify">
                {belowWide.body.slice(0, 4).map((p, i) => (
                  <Body key={i} text={p} />
                ))}
              </div>
              <Link
                href={`/article/${belowWide.id}`}
                className="font-['Lato'] text-[7px] tracking-widest uppercase text-foreground/60 underline underline-offset-2 mt-0.5 inline-block"
              >
                Continued on page 2 →
              </Link>
            </article>

            <article className="col-span-1 min-w-0 pl-2 border-0">
              <Link href={`/article/${belowNarrow.id}`} className="block mb-1">
                <h2 className={`${NYT_HEADLINE} text-[clamp(9px,1vw,13px)] leading-[1.05]`}>
                  {belowNarrow.headline}
                </h2>
              </Link>
              <p className="font-['Lato'] text-[7px] tracking-widest uppercase text-foreground/50 mb-1">
                {belowNarrow.byline}
              </p>
              <div>
                {belowNarrow.body.slice(0, 2).map((p, i) => (
                  <Body key={i} text={p} />
                ))}
              </div>
              <Link
                href={`/article/${belowNarrow.id}`}
                className="font-['Lato'] text-[7px] tracking-widest uppercase text-foreground/60 underline underline-offset-2 mt-0.5 inline-block"
              >
                More →
              </Link>
            </article>
          </section>
        </div>

        {/* Right · col 3 — lead story */}
        <article className="col-start-3 row-start-1 pl-2 pt-2 pb-2 flex flex-col min-h-0 border-none">
          <SmallCap className="mb-1">{lead.section}</SmallCap>
          <Link href={`/article/${lead.id}`} className="block mb-2">
            <h1 className={`${NYT_HEADLINE} mb-1.5`} style={{ fontSize: "clamp(18px, 2.2vw, 28px)" }}>
              {lead.headline}
            </h1>
            {lead.kicker && (
              <p
                className="font-['Playfair_Display'] italic text-foreground/85 leading-[1.2]"
                style={{ fontSize: "clamp(12px, 1.4vw, 16px)" }}
              >
                {lead.kicker}
              </p>
            )}
          </Link>
          <p className="font-['Lato'] text-[7.5px] tracking-widest uppercase text-foreground/60 mb-2">
            {lead.byline}
          </p>
          <div className="flex-1 min-h-0 [column-count:2] [column-gap:10px] max-[1000px]:[column-count:1] max-[1000px]:[column-gap:0]">
            {lead.body.map((p, i) => (
              <Body key={i} text={p} />
            ))}
          </div>
          <Link
            href={`/article/${lead.id}`}
            className="font-['Lato'] text-[8px] tracking-widest uppercase text-foreground/70 underline underline-offset-2 mt-2 shrink-0"
          >
            Continue reading →
          </Link>
        </article>
      </div>

      <EditorialFeature />

      <Footer />
    </>
  );
}
