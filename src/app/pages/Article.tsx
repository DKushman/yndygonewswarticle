import Link from "next/link";
import { SmallCap, Logo, Header, Footer } from "../components/newspaper";
import { getArticle, formatDate, ARTICLES } from "../data/articles";

export default function Article({ id }: { id: string }) {
  const article = getArticle(id);

  if (!article) {
    return (
      <div className="py-24 text-center">
        <Logo className="h-12 w-auto mx-auto mb-6" />
        <p className="font-['Playfair_Display'] italic text-foreground/80 mb-4">Article not found.</p>
        <Link href="/archive" className="font-['Lato'] text-[9px] tracking-widest uppercase underline underline-offset-2">
          Back to all articles →
        </Link>
      </div>
    );
  }

  const related = ARTICLES.filter((a) => a.id !== article.id).slice(0, 4);

  return (
    <>
      <Header />

      {/* Article head */}
      <article className="mx-auto max-w-4xl mt-4">
        <div className="font-['Lato'] text-[8px] tracking-[0.25em] uppercase text-foreground/70 mb-2 text-center">
          {article.section}
        </div>
        <h1
          className="font-['Archivo'] font-extrabold text-foreground leading-[1.02] text-center"
          style={{ fontSize: "clamp(30px, 6vw, 60px)" }}
        >
          {article.headline}
        </h1>
        {(article.subhead || article.kicker) && (
          <p
            className="font-['Playfair_Display'] italic text-foreground/85 leading-[1.15] mt-2 text-center"
            style={{ fontSize: "clamp(14px, 2.4vw, 22px)" }}
          >
            {article.subhead ?? article.kicker}
          </p>
        )}
        <div className="flex items-center justify-center gap-3 mt-3 pb-2 border-b border-foreground">
          <SmallCap>{article.byline}</SmallCap>
          <SmallCap>·</SmallCap>
          <SmallCap>{formatDate(article.dateISO)}</SmallCap>
        </div>

        {/* Hero */}
        <figure className="mt-4">
          <img
            src={article.hero}
            alt={article.headline}
            className="w-full max-h-[60vh] object-cover"
            style={{
              filter: article.heroColor
                ? "contrast(1.03) saturate(1.02)"
                : "grayscale(100%) contrast(1.06) brightness(0.96)",
            }}
          />
          <figcaption className="font-['Lato'] text-[8px] leading-[1.4] text-foreground/70 mt-1">
            {article.heroCaption}
          </figcaption>
        </figure>

        {/* Body — dense newspaper columns; first paragraph gets a drop cap */}
        <div className="mt-4 [column-count:1] md:[column-count:2] lg:[column-count:3] [column-gap:24px] [column-rule:1px_solid_rgba(0,0,0,0.15)]">
          {article.body.map((p, i) =>
            i === 0 ? (
              <p
                key={i}
                className="font-['Libre_Baskerville'] text-[12px] leading-[1.55] text-foreground text-justify hyphens-auto mb-2 break-inside-avoid-column [&::first-letter]:font-['Playfair_Display'] [&::first-letter]:font-black [&::first-letter]:float-left [&::first-letter]:text-[48px] [&::first-letter]:leading-[0.8] [&::first-letter]:pr-1.5 [&::first-letter]:pt-1"
              >
                {p}
              </p>
            ) : (
              <p
                key={i}
                className="font-['Libre_Baskerville'] text-[12px] leading-[1.55] text-foreground text-justify hyphens-auto mb-2 break-inside-avoid-column"
              >
                {p}
              </p>
            )
          )}
        </div>
      </article>

      {/* Related / more from the archive */}
      <div className="border-t-[2px] border-foreground mt-8 pt-2">
        <div className="font-['Lato'] text-[8px] tracking-[0.25em] uppercase text-foreground/70 mb-3">
          More From the Archive
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {related.map((a) => (
            <Link key={a.id} href={`/article/${a.id}`} className="group flex flex-col">
              <img
                src={a.hero}
                alt={a.headline}
                className="w-full h-20 object-cover mb-1"
                style={{ filter: a.heroColor ? "contrast(1.03)" : "grayscale(100%) contrast(1.05)" }}
              />
              <SmallCap>{a.section}</SmallCap>
              <h3 className="font-['Archivo'] font-extrabold text-foreground leading-[1.1] group-hover:underline decoration-1 underline-offset-2"
                style={{ fontSize: "clamp(12px, 1.5vw, 15px)" }}>
                {a.headline}
              </h3>
            </Link>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}
