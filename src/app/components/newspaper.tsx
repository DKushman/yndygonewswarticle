import Link from "next/link";

export function Body({ text }: { text: string }) {
  return (
    <p className="font-['Libre_Baskerville'] text-[11px] leading-[1.35] text-foreground text-justify hyphens-auto mb-[4px] break-inside-avoid-column">
      {text}
    </p>
  );
}

export function SmallCap({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`font-['Lato'] text-[7.5px] tracking-widest uppercase text-foreground/70 ${className}`}>
      {children}
    </span>
  );
}

/** The YNDYGO logo mark, links home by default. */
export function Logo({ className = "", href = "/" }: { className?: string; href?: string }) {
  return (
    <Link href={href} className="inline-block">
      <img src="/YNDYGOlogo.svg" alt="YNDYGO" className={className} />
    </Link>
  );
}

/**
 * Shared masthead header — identical on every page.
 * Modeled on the classic broadsheet nameplate: motto box · logo · weather,
 * with a rule bar below carrying navigation, the date and the price.
 */
export function Header({ date }: { date?: string }) {
  const shownDate =
    date ??
    new Date().toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  return (
    <header className="pt-3 pb-1">
      {/* Nameplate row */}
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-4">
        {/* Motto box — full on desktop, compact on mobile */}
        <div className="justify-self-start">
          <div className="hidden sm:block border border-foreground px-2 py-1 max-w-[200px]">
            <p className="font-['Playfair_Display'] italic text-[11px] leading-[1.35] text-foreground text-center">
              Not a Newspaper, don&rsquo;t get fooled
            </p>
          </div>
          <div className="sm:hidden border border-foreground px-1.5 py-0.5 max-w-[120px]">
            <p className="font-['Playfair_Display'] italic text-[11px] leading-[1.35] text-foreground text-center">
              Not a Newspaper
            </p>
          </div>
        </div>

        {/* Logo */}
        <div className="justify-self-center col-start-2">
          <Logo className="h-9 sm:h-12 md:h-16 w-auto" />
        </div>

        {/* Weather — full on desktop, degrees + condition on mobile */}
        <div className="justify-self-end max-w-[220px] text-right">
          <div className="hidden sm:block">
            <div className="font-['Lato'] text-[11px] tracking-widest uppercase text-foreground font-bold mb-0.5">
              The Weather
            </div>
            <p className="font-['Libre_Baskerville'] text-[11px] leading-[1.35] text-foreground/75">
              Today, clouds and sun, turning windy, high 61. Tonight, very windy, a shower early, low 48. Tomorrow, sunny to partly cloudy, windy, high 54.
            </p>
          </div>
          <div className="sm:hidden">
            <div className="font-['Lato'] text-[11px] tracking-widest uppercase text-foreground font-bold">
              61° · Sunny
            </div>
          </div>
        </div>
      </div>

      {/* Rule bar: nav · date · location */}
      <div className="border-t border-b border-foreground mt-2 py-0.5 grid grid-cols-3 items-center">
        <Link
          href="/archive"
          className="justify-self-start font-['Libre_Baskerville'] text-[11px] leading-[1.35] text-foreground/80 underline decoration-foreground/40 underline-offset-2 hover:text-foreground"
        >
          All Articles →
        </Link>
        <span className="justify-self-center text-center font-['Libre_Baskerville'] text-[11px] leading-[1.35] text-foreground/80">
          {shownDate}
        </span>
        <span className="justify-self-end font-['Libre_Baskerville'] text-[11px] leading-[1.35] text-foreground/80">
          Berlin, Germany
        </span>
      </div>
    </header>
  );
}

const EDITORIAL_PARAS = [
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  "Curabitur pretium tincidunt lacus. Nulla facilisi. Ut fringilla. Suspendisse potenti. Nunc feugiat mi a tellus consequat imperdiet. Vestibulum sapien proin quam etiam ultrices.",
  "Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Proin vel arcu eu tortor facilisis tincidunt. Integer sit amet magna in magna gravida feugiat.",
  "Maecenas fermentum, sem in pharetra pellentesque, velit turpis volutpat ante, in pharetra metus odio a lectus. Nullam eu ante vel sem convallis rutrum. Fusce dictum libero quis erat maximus, vitae volutpat diam luctus.",
  "Vivamus luctus urna sed urna ultricies ac tempor dui sagittis. In condimentum facilisis porta. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor lorem.",
  "Nam liber tempor cum soluta nobis eleifend option congue nihil imperdiet doming id quod mazim placerat facer possim assum. Typi non habent claritatem insitam; est usus legentis in iis qui facit eorum claritatem.",
  "Investigationes demonstraverunt lectores legere me lius quod ii legunt saepius. Claritas est etiam processus dynamicus, qui sequitur mutationem consuetudium lectorum. Mirum est notare quam littera gothica, quam nunc putamus parum claram.",
  "Anteposuerit litterarum formas humanitatis per seacula quarta decima et quinta decima. Eodem modo typi, qui nunc nobis videntur parum clari, fiant sollemnes in futurum. Ut wisi enim ad minim veniam, quis nostrud exerci tation.",
  "Sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt.",
  "At vero eos et accusam et justo duo dolores et ea rebum. Kasd gubergren, no sea takimata sanctus est. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat.",
  "Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est.",
];

/** Full silhouette contour — tight-cropped editorial-cutout.png (668×821). */
const EDITORIAL_SHAPE =
  "[shape-outside:polygon(51.5%_0%,54.2%_0%,63%_4.1%,66.8%_8.3%,67.2%_12.5%,66%_16.7%,64.5%_20.8%,63.3%_25%,63.8%_29.1%,74.3%_33.3%,80.2%_37.5%,82.3%_41.7%,84.1%_45.8%,84.9%_49.9%,87.9%_54.1%,95.2%_58.2%,99.9%_62.5%,98.5%_66.6%,93.7%_70.8%,91.9%_74.9%,90%_79%,70.5%_83.2%,71.9%_87.5%,73.7%_91.6%,75.1%_95.7%,75.9%_99.9%,24.9%_99.9%,25%_95.7%,26%_91.6%,27.4%_87.5%,28.6%_83.2%,29.6%_79%,12%_74.9%,9.1%_70.8%,1.6%_66.6%,0%_62.5%,2.7%_58.2%,7.2%_54.1%,13%_49.9%,16.3%_45.8%,18.3%_41.7%,20.7%_37.5%,28.6%_33.3%,35.9%_29.1%,36.5%_25%,36.2%_20.8%,36.8%_16.7%,38.3%_12.5%,39.5%_8.3%,42.7%_4.1%,51.5%_0%)]";

/** Editorial spread — figure left, text wraps the silhouette on the right. */
export function EditorialFeature() {
  return (
    <section className="my-8">
      <div className="border-t-[2px] border-foreground mb-4" />
      <div className="mb-3">
        <SmallCap>Editorial · Placeholder</SmallCap>
        <h2
          className="font-['Archivo'] font-extrabold text-foreground leading-[1.05] mt-1"
          style={{ fontSize: "clamp(22px, 4vw, 36px)" }}
        >
          The Figure in the Room
        </h2>
        <p className="font-['Playfair_Display'] italic text-foreground/85 leading-[1.2] mt-1 text-[15px] sm:text-[17px]">
          A study in silhouette, surface, and the slow read.
        </p>
      </div>

      {/* Mobile: image centred, then two text columns */}
      <div className="md:hidden">
        <img
          src="/editorial-cutout.png"
          alt="Editorial figure"
          className="mx-auto block w-[min(100%,420px)] h-auto mb-4"
          width={420}
          height={516}
          decoding="async"
        />
        <div className="[column-count:2] [column-gap:14px] [column-rule:1px_solid_rgba(0,0,0,0.15)]">
          {EDITORIAL_PARAS.map((text, i) =>
            i === 0 ? (
              <p
                key={i}
                className="font-['Libre_Baskerville'] text-[11px] leading-[1.35] text-foreground text-justify hyphens-auto mb-[4px] break-inside-avoid-column [&::first-letter]:font-['Playfair_Display'] [&::first-letter]:font-black [&::first-letter]:float-left [&::first-letter]:text-[38px] [&::first-letter]:leading-[0.8] [&::first-letter]:pr-1.5 [&::first-letter]:pt-1 [&::first-letter]:text-[#b87a7a]"
              >
                {text}
              </p>
            ) : (
              <Body key={i} text={text} />
            )
          )}
        </div>
      </div>

      {/* Desktop — figure flush left (no PNG frame), larger, text wraps silhouette */}
      <article className="hidden md:block md:flow-root">
        <div
          className={`float-left -ml-3 sm:-ml-8 lg:-ml-12 w-[min(58%,640px)] max-w-[640px] mr-5 mb-1 [shape-margin:0.75rem] ${EDITORIAL_SHAPE}`}
        >
          <img
            src="/editorial-cutout.png"
            alt="Editorial figure"
            width={640}
            height={787}
            decoding="async"
            className="block w-full h-auto select-none"
          />
        </div>

        <p className="font-['Libre_Baskerville'] text-[11px] leading-[1.35] text-foreground text-justify hyphens-auto mb-[4px] [&::first-letter]:font-['Playfair_Display'] [&::first-letter]:font-black [&::first-letter]:float-left [&::first-letter]:text-[52px] [&::first-letter]:leading-[0.75] [&::first-letter]:pr-2 [&::first-letter]:pt-1 [&::first-letter]:text-[#b87a7a]">
          {EDITORIAL_PARAS[0]}
        </p>
        {EDITORIAL_PARAS.slice(1).map((text, i) => (
          <Body key={i} text={text} />
        ))}
      </article>

      <p className="font-['Lato'] text-[8px] leading-[1.4] text-foreground/60 mt-2 text-center md:text-left">
        Placeholder copy for layout testing. Replace with final editorial text.
      </p>
    </section>
  );
}

type Clue = { n: number; clue: string; answer: string };

/** Culture-word bank — lengths matched to the centred YY grid slots. */
const WORD_BANK: Clue[] = [
  // 3
  { n: 0, clue: "Drake’s Toronto label, briefly", answer: "OVO" },
  { n: 0, clue: "Big Apple city letters", answer: "NYC" },
  { n: 0, clue: "Genre of 36 Chambers", answer: "RAP" },
  { n: 0, clue: "Gallery wall staple", answer: "ART" },
  { n: 0, clue: "East Coast label trio", answer: "ROC" },
  { n: 0, clue: "Genetic culture code", answer: "DNA" },
  { n: 0, clue: "Uncooked, or a magazine vibe", answer: "RAW" },
  // 4
  { n: 0, clue: "“Air” sneaker giant", answer: "NIKE" },
  { n: 0, clue: "The name behind BAPE", answer: "NIGO" },
  { n: 0, clue: "Tyler’s 2019 album", answer: "IGOR" },
  { n: 0, clue: "Mamba Mentality player", answer: "KOBE" },
  { n: 0, clue: "Repetitions in Pharrell’s tag", answer: "FOUR" },
  { n: 0, clue: "Checkered skate shoe brand", answer: "VANS" },
  { n: 0, clue: "Nigo’s ape brand, short", answer: "BAPE" },
  { n: 0, clue: "Sneaker slang for flex", answer: "DRIP" },
  { n: 0, clue: "Dior’s four letters", answer: "DIOR" },
  // 5
  { n: 0, clue: "Kanye’s sneaker line", answer: "YEEZY" },
  { n: 0, clue: "Miuccia’s house", answer: "PRADA" },
  { n: 0, clue: "Ugly-chic Italian house", answer: "GUCCI" },
  { n: 0, clue: "____ Boomin want some more", answer: "METRO" },
  { n: 0, clue: "Crown-logo watch house", answer: "ROLEX" },
  { n: 0, clue: "NYC hip-hop borough", answer: "BRONX" },
  { n: 0, clue: "London Calling band (no “The”)", answer: "CLASH" },
  { n: 0, clue: "Heavyweight magazine of style", answer: "VOGUE" },
  // 6
  { n: 0, clue: "Lil Yachty’s song-country", answer: "POLAND" },
  { n: 0, clue: "Soup-can pop artist", answer: "WARHOL" },
  { n: 0, clue: "Jamaican sound-system genre", answer: "REGGAE" },
  { n: 0, clue: "Shawn’s skate label", answer: "STUSSY" },
  { n: 0, clue: "Anonymous street artist", answer: "BANKSY" },
  { n: 0, clue: "London skate brand", answer: "PALACE" },
  { n: 0, clue: "Air ____, named for MJ", answer: "JORDAN" },
  { n: 0, clue: "Grime MC of “Shutdown”", answer: "SKEPTA" },
  // 7
  { n: 0, clue: "Red-box NYC skate brand", answer: "SUPREME" },
  { n: 0, clue: "Binge-era streamer", answer: "NETFLIX" },
  { n: 0, clue: "House of the Medusa", answer: "VERSACE" },
  // 8
  { n: 0, clue: "Virgil’s first label", answer: "OFFWHITE" },
  // 9
  { n: 0, clue: "Culture site of the hype cycle", answer: "HYPEBEAST" },
  // 10
  { n: 0, clue: "App with “its own era”", answer: "SOUNDCLOUD" },
  { n: 0, clue: "Enter the ____ (36 Chambers)", answer: "WUTANGCLAN" },
  // 15
  { n: 0, clue: "What Frieze and Basel deal in", answer: "CONTEMPORARYART" },
  { n: 0, clue: "Bape to Palace to Corteiz", answer: "STREETWEARICONS" },
  { n: 0, clue: "Runway meeting the stereo", answer: "FASHIONANDMUSIC" },
  { n: 0, clue: "Small-batch drops, two words", answer: "LIMITEDEDITIONS" },
  { n: 0, clue: "Buyer of rare runway pieces", answer: "MODERNCOLLECTOR" },
  { n: 0, clue: "YNDYGO tagline fragment", answer: "PRINTEDNOWHERE" },
  { n: 0, clue: "Murals from Berlin to Brooklyn", answer: "GLOBALSTREETART" },
];

function ClueList({ title, clues }: { title: string; clues: Clue[] }) {
  return (
    <div>
      <div className="font-['Lato'] text-[9px] tracking-[0.25em] uppercase text-foreground font-bold mb-1.5 border-b border-foreground pb-0.5">
        {title}
      </div>
      <ol className="space-y-1">
        {clues.map((c) => (
          <li key={`${title}-${c.n}-${c.answer}`} className="font-['Libre_Baskerville'] text-[8.5px] leading-[1.35] text-foreground/85">
            <span className="font-bold text-foreground">{c.n}.</span> {c.clue}{" "}
            <span className="font-['Lato'] tracking-wider uppercase text-foreground/50">
              &mdash; {c.answer} ({c.answer.length})
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/**
 * Front-page crossword. Black squares form a clean YNDYGO "YY" monogram —
 * two interlocking Y letterforms — with culture clues fitted to the real slots.
 */
export function Crossword() {
  const COLS = 15;
  const ROWS = 15;

  const black = new Set<string>();
  const add = (r: number, c: number) => {
    if (r >= 0 && r < ROWS && c >= 0 && c < COLS) black.add(`${r},${c}`);
  };

  /** Solid Y: 2-cell diagonal arms, single-cell stem on the axis. */
  const drawY = (ax: number, top: number, armLen: number, stemEnd: number) => {
    for (let k = 0; k < armLen; k++) {
      const L = ax - (armLen - k);
      const R = ax + (armLen - k);
      add(top + k, L);
      add(top + k, L + 1);
      add(top + k, R);
      add(top + k, R - 1);
    }
    add(top + armLen, ax);
    for (let r = top + armLen + 1; r <= stemEnd; r++) add(r, ax);
  };

  const TOP = 4;
  const STEM_END = 10;

  // Interlocking YY, centred in the 15×15 grid
  drawY(5, TOP, 4, STEM_END);
  drawY(9, TOP, 4, STEM_END);

  // Quiet corner / mid-edge frame (180° symmetric), no noise
  for (const [r, c] of [
    [0, 0],
    [0, 7],
    [0, 14],
    [7, 0],
    [7, 14],
    [14, 0],
    [14, 7],
    [14, 14],
  ] as const) {
    add(r, c);
  }

  const isBlack = (r: number, c: number) => black.has(`${r},${c}`);

  type Slot = { num: number; len: number };
  const numberAt = new Map<string, number>();
  const acrossSlots: Slot[] = [];
  const downSlots: Slot[] = [];
  let num = 0;

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (isBlack(r, c)) continue;
      const startsAcross =
        (c === 0 || isBlack(r, c - 1)) && c + 1 < COLS && !isBlack(r, c + 1);
      const startsDown =
        (r === 0 || isBlack(r - 1, c)) && r + 1 < ROWS && !isBlack(r + 1, c);
      if (startsAcross || startsDown) {
        num++;
        numberAt.set(`${r},${c}`, num);
      }
      if (startsAcross) {
        let len = 0;
        while (c + len < COLS && !isBlack(r, c + len)) len++;
        if (len >= 3) acrossSlots.push({ num, len });
      }
      if (startsDown) {
        let len = 0;
        while (r + len < ROWS && !isBlack(r + len, c)) len++;
        if (len >= 3) downSlots.push({ num, len });
      }
    }
  }

  // Longest slots first so the big culture words land cleanly
  const pool = [...WORD_BANK].sort((a, b) => b.answer.length - a.answer.length);
  const usedAnswers = new Set<string>();
  const usedNums = new Set<number>();

  const fill = (slots: Slot[]): Clue[] => {
    const ordered = [...slots].sort((a, b) => b.len - a.len || a.num - b.num);
    const out: Clue[] = [];
    for (const slot of ordered) {
      if (usedNums.has(slot.num)) continue;
      const hit = pool.find(
        (a) => !usedAnswers.has(a.answer) && a.answer.length === slot.len
      );
      if (hit) {
        usedAnswers.add(hit.answer);
        usedNums.add(slot.num);
        out.push({ n: slot.num, clue: hit.clue, answer: hit.answer });
      }
    }
    return out.sort((a, b) => a.n - b.n);
  };

  const acrossClues = fill(acrossSlots);
  const downClues = fill(downSlots);

  const cells: React.ReactNode[] = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const cellBlack = isBlack(r, c);
      const n = numberAt.get(`${r},${c}`);
      cells.push(
        <div
          key={`${r}-${c}`}
          className={`relative border border-foreground/70 ${cellBlack ? "bg-foreground" : "bg-transparent"}`}
        >
          {n && (
            <span className="absolute top-[1px] left-[1px] font-['Lato'] text-[5px] leading-none text-foreground/70">
              {n}
            </span>
          )}
        </div>
      );
    }
  }

  return (
    <section className="my-6">
      <div className="border-t-[3px] border-foreground" />
      <div className="border-t border-foreground mt-[2px] mb-3" />
      <div className="flex items-baseline justify-between mb-3">
        <h2 className="font-['Archivo'] font-extrabold text-foreground leading-none" style={{ fontSize: "clamp(18px, 3vw, 30px)" }}>
          The Crossword
        </h2>
        <SmallCap>No. 1 · The Culture Grid</SmallCap>
      </div>

      <div className="relative mx-auto w-full max-w-[420px] border-2 border-foreground bg-[#f4f1ea]/40">
        <div
          className="grid"
          style={{
            gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))`,
            aspectRatio: `${COLS} / ${ROWS}`,
          }}
        >
          {cells}
        </div>
      </div>

      <p className="font-['Playfair_Display'] italic text-center text-foreground/70 text-[10px] mt-2 mb-4">
        The black squares spell the &ldquo;YY&rdquo; monogram. Answers below &mdash; no cheating.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
        <ClueList title="Across" clues={acrossClues} />
        <ClueList title="Down" clues={downClues} />
      </div>
    </section>
  );
}

/** Newspaper-style footer with fine-print links. */
export function Footer() {
  const year = new Date().getFullYear();
  const groups: { title: string; links: string[] }[] = [
    { title: "Company", links: ["Contact", "Careers", "Press", "Wholesale"] },
    { title: "Legal", links: ["Datenschutz", "Impressum", "Terms of Service", "Cookie Policy"] },
  ];

  return (
    <footer className="mt-10 border-t-[3px] border-foreground">
      <div className="border-t border-foreground mt-[2px]" />
      <div className="pt-4 pb-8">
        <div className="grid grid-cols-2 gap-x-4 gap-y-5 max-w-md">
          {groups.map((g) => (
            <div key={g.title}>
              <div className="font-['Lato'] text-[8px] tracking-[0.25em] uppercase text-foreground font-bold mb-1.5">
                {g.title}
              </div>
              <ul className="space-y-1">
                {g.links.map((l) => (
                  <li key={l}>
                    <Link
                      href="#"
                      className="font-['Libre_Baskerville'] text-[8.5px] leading-[1.3] text-foreground/75 hover:text-foreground hover:underline underline-offset-2"
                    >
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-foreground/40 mt-6 pt-3 flex flex-col sm:flex-row items-center justify-between gap-2">
          <Logo className="h-6 w-auto" />
          <p className="font-['Lato'] text-[7px] tracking-widest uppercase text-foreground/60 text-center">
            © {year} YNDYGO · Not a Newspaper · Printed nowhere, read everywhere
          </p>
        </div>
      </div>
    </footer>
  );
}

/** Repeating fold + paper texture wrapper used by every page. */
export function PaperLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="min-h-screen bg-[#eceae4] text-foreground"
      style={{
        backgroundColor: "#eceae4",
        backgroundImage: [
          `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='a'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23a)' opacity='0.22'/%3E%3C/svg%3E")`,
          `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='c'%3E%3CfeTurbulence type='turbulence' baseFrequency='0.35' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23c)' opacity='0.13'/%3E%3C/svg%3E")`,
          `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='700' height='700'%3E%3Cfilter id='b'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.009' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='700' height='700' filter='url(%23b)' opacity='0.13'/%3E%3C/svg%3E")`,
          "radial-gradient(closest-side at 12% 22%, rgba(120,95,55,0.10), rgba(120,95,55,0) 70%)",
          "radial-gradient(closest-side at 88% 68%, rgba(120,95,55,0.09), rgba(120,95,55,0) 72%)",
          "radial-gradient(closest-side at 40% 90%, rgba(90,75,45,0.08), rgba(90,75,45,0) 70%)",
          "radial-gradient(130% 130% at 50% 25%, rgba(255,255,255,0.35) 0%, rgba(0,0,0,0.10) 100%)",
          "linear-gradient(180deg, #f0eee8 0%, #e8e6df 55%, #e2e0d7 100%)",
        ].join(", "),
        backgroundSize: "auto, auto, auto, 90% 60%, 70% 55%, 80% 50%, auto, auto",
        backgroundRepeat: "repeat, repeat, repeat, no-repeat, no-repeat, no-repeat, no-repeat, no-repeat",
      }}
    >
      <div className="relative px-3 sm:px-8 lg:px-12">
        {/* Repeating "fold" creases every 95vh */}
        <div
          className="pointer-events-none absolute inset-0 z-20"
          style={{
            backgroundImage:
              "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 96.4%, rgba(0,0,0,0.10) 97.6%, rgba(0,0,0,0.16) 98.3%, rgba(255,255,255,0.28) 99.1%, rgba(0,0,0,0) 100%)",
            backgroundSize: "100% 95vh",
            backgroundRepeat: "repeat-y",
          }}
        />
        {children}
      </div>
    </div>
  );
}
