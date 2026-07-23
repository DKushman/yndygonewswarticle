import Link from "next/link";
import { Body, SmallCap, Header, Footer, EditorialFeature, ArticleHero } from "../components/newspaper";
import { getArticle } from "../data/articles";

const NYT_HEADLINE =
  "font-['Archivo'] font-extrabold uppercase text-foreground leading-[1.02] tracking-[-0.01em]";

const HOME_PHOTO_BW =
  "grayscale(100%) contrast(1.06) brightness(0.95)";

const PHOTO_CAPTION_CLASS =
  "font-['Lato'] text-[8px] leading-[1.4] text-foreground/70 mt-1";

const HOME_PHOTOS = {
  mg0388: {
    src: "/mg-0388.jpg",
    alt: "Fredo is wearing our Monogramm windbreaker",
    caption: "Fredo is wearing our Monogramm windbreaker",
  },
  dsc5561: {
    src: "/dsc-5561.jpg",
    alt: "Leander Sonntag is wearing our sport jacket",
    caption: "Leander Sonntag is wearing our sport jacket",
  },
} as const;

function HomeBottomPhoto({
  src,
  alt,
  caption,
  className = "",
}: {
  src: string;
  alt: string;
  caption: string;
  className?: string;
}) {
  return (
    <figure className={`m-0 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className="w-full block object-cover aspect-video"
        style={{ filter: HOME_PHOTO_BW }}
      />
      <figcaption className={PHOTO_CAPTION_CLASS}>{caption}</figcaption>
    </figure>
  );
}

function splitBodyEvenly(paragraphs: string[]): [string, string] {
  const full = paragraphs.join(" ").trim();
  if (!full) return ["", ""];

  const mid = Math.floor(full.length / 2);
  let splitAt = full.lastIndexOf(" ", mid);
  if (splitAt < mid * 0.7) splitAt = full.indexOf(" ", mid);
  if (splitAt < 0) splitAt = mid;

  return [full.slice(0, splitAt).trim(), full.slice(splitAt).trim()];
}

function BalancedBodyColumns({
  paragraphs,
  className = "",
  gapClass = "gap-3",
}: {
  paragraphs: string[];
  className?: string;
  gapClass?: string;
}) {
  const [left, right] = splitBodyEvenly(paragraphs);

  return (
    <div className={`grid grid-cols-2 ${gapClass} ${className}`}>
      <div className="text-justify">
        <Body text={left} />
      </div>
      <div className="text-justify">
        <Body text={right} />
      </div>
    </div>
  );
}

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

        <BalancedBodyColumns paragraphs={lead.body} className="mb-4" gapClass="gap-[12px]" />

        <div className="grid grid-cols-2 gap-2 mb-4">
          <HomeBottomPhoto {...HOME_PHOTOS.mg0388} />
          <HomeBottomPhoto {...HOME_PHOTOS.dsc5561} />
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
      </div>

      {/* ===== DESKTOP ===== */}
      <div className="hidden md:grid md:grid-cols-3 md:mt-3 md:h-[80vh] md:min-h-0 md:items-stretch">
        {/* Left stack · cols 1–2 — video then articles */}
        <div className="col-span-2 flex flex-col min-w-0 h-full min-h-0">
          <figure className="m-0 flex-1 min-h-0 flex flex-col border-none pr-2 pt-2 pb-1.5">
            <Link href={`/article/${lead.id}`} className="block flex-1 min-h-0">
              <ArticleHero
                hero={lead.hero}
                heroVideo={lead.heroVideo}
                alt={lead.headline}
                className="w-full h-full object-cover block"
              />
            </Link>
            <figcaption className="shrink-0 font-['Lato'] text-[8px] leading-[1.4] text-foreground/70 mt-1">
              {lead.heroCaption}
            </figcaption>
          </figure>

          <section className="shrink-0 pr-2 pt-1.5 pb-0 grid grid-cols-3 gap-0 items-start">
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
            </article>
          </section>
        </div>

        {/* Right · col 3 — lead story */}
        <article className="col-start-3 row-start-1 pl-2 pt-2 pb-0 min-w-0 h-full min-h-0 border-none flex flex-col">
          <Link href={`/article/${lead.id}`} className="block mb-2 shrink-0">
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
          <p className="font-['Lato'] text-[7.5px] tracking-widest uppercase text-foreground/60 mb-2 shrink-0">
            {lead.byline}
          </p>
          <BalancedBodyColumns paragraphs={lead.body} className="flex-1 min-h-0" gapClass="gap-[10px]" />
          <div className="mt-auto shrink-0 pt-2 grid grid-cols-2 gap-1.5 items-end">
            <HomeBottomPhoto {...HOME_PHOTOS.mg0388} />
            <HomeBottomPhoto {...HOME_PHOTOS.dsc5561} />
          </div>
        </article>
      </div>

      <EditorialFeature />

      <Footer />
    </>
  );
}
