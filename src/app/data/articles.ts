const PLACEHOLDER_IMAGES = {
  artFair:
    "https://images.unsplash.com/photo-1561214115-f2f134cc4912?auto=format&fit=crop&w=1200&q=80",
  museum:
    "https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=1200&q=80",
  archival:
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=80",
} as const;

export type Article = {
  id: string;
  section: string;
  kicker?: string;
  headline: string;
  subhead?: string;
  byline: string;
  dateISO: string; // YYYY-MM-DD
  hero: string;
  heroVideo?: string;
  heroCaption: string;
  heroColor?: boolean; // render in color instead of grayscale
  dek: string; // short summary for archive
  body: string[]; // full article paragraphs
};

export const ARTICLES: Article[] = [
  {
    id: "a-question-of-affordability",
    section: "By David Joel Chiosea",
    kicker: "We want to create a playground for our visions",
    headline: "YNDYGO is a creative medium!",
    byline: "By David Joel Chiosea",
    dateISO: "2024-10-30",
    hero: PLACEHOLDER_IMAGES.artFair,
    heroVideo: "/frieze-video.mp4",
    heroCaption:
      "MONOGRAMM belt campaign 2024, filmed in Berlin near Palais Populaire, with Constantin Gruijic as the model.",
    dek: "We want to create a playground for our visions",
    body: [
      `The main focus of YNDYGO is on clothing, but the brand is ultimately built to be an open creative medium. The idea is to create a quiet world shaped by subtle aesthetics, soft pastel elements, and clean visual details that feel intuitive rather than forced. While apparel serves as our anchor, YNDYGO expands into different creative spaces with no set boundaries or direction. We do not see design as a rigid rulebook, but as a subtle background for everyday life. By blending relaxed silhouettes with understated color palettes, we aim to build an atmosphere that leaves genuine room for individual interpretation and personal feeling.`,
      `Through this medium, we use design to question daily routines, ordinary objects, and fast-moving trends, revealing sides of them that often go unnoticed. By highlighting subtle dissonances in the things around us, we challenge conventional perspectives without being loud, rigid, or instructive. It is an exploration of how everyday elements interact with our inner states, bringing contrasting details into a quiet, thoughtful harmony. We want to take the familiar moments we pass by every day and look at them from a different angle, allowing room for friction, contrast, and unexpected clarity.`,
      `Rather than defining a single fixed narrative, YNDYGO stays open to whatever direction it organically moves toward next. Apparel is just the first step in a much broader visual and conceptual journey that can take form through various mediums, surfaces, and spaces over time. It is less about telling you what to think, how to wear a piece, or how to feel, and more about offering a calm, versatile canvas. It is a space where you can connect with any emotion you choose, see the world in whatever way you want, and simply shape the impulse.`,
    ],
  },
  {
    id: "celebrating-a-century",
    section: "Accessories",
    headline: "MONOGRAMM BELT",
    subhead: "Leather and stainless steel, shaped with quiet intention.",
    byline: "By David Joel Chiosea",
    dateISO: "2024-10-30",
    hero: PLACEHOLDER_IMAGES.museum,
    heroColor: true,
    heroCaption:
      "Above, Cheyenne Julien’s painting “Solar Rainbow at Orchard Beach,” 2023, part of the museum’s centennial exhibition.",
    dek: "A leather belt with a stainless steel buckle, subtle, practical, and made for every situation.",
    body: [
      `Made from leather with a stainless steel buckle. Perfect for a night out, and for keeping your pants up in every situation :)`,
      `The campaign film was shot in Berlin, near Palais Populaire, a calm city backdrop for a quiet, everyday essential. Three eighteen year olds with no real videoshooting background, only an eye for aesthetics, sit behind this film.`,
    ],
  },
  {
    id: "a-drive-in-church-in-denmark",
    section: "News",
    headline: "New Video coming!",
    byline: "By David Joel Chiosea",
    dateISO: "2024-10-29",
    hero: PLACEHOLDER_IMAGES.archival,
    heroCaption: "Follow @yndygo on Instagram for new releases and visual notes.",
    dek: "A new film is in the works. Until then, follow us on Instagram.",
    body: [
      `A new video is on its way. Until then, look to our Instagram for fresh films, quiet collages, and small visual impulses as they land.`,
      `Follow along for whatever comes next: fragments, moods, and ideas posted in passing, without much announcement or noise.`,
    ],
  },
  {
    id: "iran-frees-navy-veteran",
    section: "International",
    headline: "Iran Frees Navy Veteran",
    byline: "By Dilan Farrah",
    dateISO: "2024-10-29",
    hero: PLACEHOLDER_IMAGES.artFair,
    heroCaption: "The veteran, freed after 18 months, is greeted by family at the airport.",
    dek: "The release of Michael K. White, held nearly two years, came a day after an Iranian scientist held in the United States was returned to Iran.",
    body: [
      `The release of Michael K. White, held nearly two years, came a day after an Iranian scientist held in the United States was returned to Iran, in what officials on both sides described as a carefully choreographed exchange.`,
      `Mr. White, a Navy veteran, had been detained since 2022 on charges his family and the State Department called baseless.`,
      `Diplomats cautioned that the swap did not signal a broader thaw, but both governments left open the possibility of further talks.`,
    ],
  },
  {
    id: "trumps-constitutional-approval",
    section: "Sportswrap",
    headline: "Feeling Refreshed at Belmont",
    byline: "By Marcus Ollie",
    dateISO: "2024-10-28",
    hero: PLACEHOLDER_IMAGES.archival,
    heroCaption: "After 10 furlong tracks, 100 people got back to work as Belmont Park resumed racing.",
    dek: "After a long layoff, the historic track reopened its gates to a hopeful, sun-warmed crowd.",
    body: [
      `After 10 furlong tracks and a long off-season layoff, some 100 workers got back to their posts as Belmont Park resumed racing to a hopeful, sun-warmed crowd on Saturday.`,
      `The reopening, delayed twice by construction, drew trainers and owners eager to test their horses on the refurbished surface.`,
      `"It feels like the sport has its home back," said one longtime handler, watching the first field thunder down the stretch.`,
    ],
  },
  {
    id: "n-b-a-restart-target",
    section: "Sportswrap",
    headline: "N.B.A. Restart Target: July 31",
    byline: "By Priya Nandakumar",
    dateISO: "2024-10-28",
    hero: PLACEHOLDER_IMAGES.artFair,
    heroCaption: "Empty arenas may soon fill again as the league eyes a summer restart.",
    dek: "A proposal approved by owners will gather the remaining teams at a single site to finish the season.",
    body: [
      `A proposal approved by owners will gather the remaining teams at a single site to finish the interrupted season, with a target restart date of July 31.`,
      `Under the plan, players and staff would live and train within a controlled campus, tested regularly and largely sealed off from the outside world.`,
      `Several stars have publicly endorsed the arrangement, though a handful have raised concerns about time away from family.`,
    ],
  },
  {
    id: "the-working-mother-burden",
    section: "Business",
    headline: "The Working Mother Burden",
    byline: "By Anita Delgado",
    dateISO: "2024-10-27",
    hero: PLACEHOLDER_IMAGES.archival,
    heroCaption: "Many working parents faced a scramble as childcare options narrowed.",
    dek: "The pandemic could see a generation of women forced into a household juggling act, economists warn.",
    body: [
      `The pandemic could see a generation of women forced into a household juggling act, with childcare and schooling disrupted and much of the extra burden falling, once again, on mothers, economists warn.`,
      `Surveys suggest women have reduced their working hours far more sharply than men over the same period.`,
      `Advocates are pressing employers for flexible schedules and expanded leave, warning that without them years of hard-won gains could be reversed.`,
    ],
  },
  {
    id: "a-visit-with-tanya-paut",
    section: "Weekend Arts",
    headline: "A Visit With Tanya Paut",
    byline: "By Georgia Mbeki",
    dateISO: "2024-10-27",
    hero: PLACEHOLDER_IMAGES.museum,
    heroColor: true,
    heroCaption: "The painter Tanya Paut in her light-filled studio.",
    dek: "In her first major interview, the painter reflects on colour, memory and the long road to recognition.",
    body: [
      `In her first major interview, the painter Tanya Paut reflects on colour, memory and the long road to recognition after decades of working in relative obscurity.`,
      `Her canvases, dense with layered pigment, have lately drawn the attention of curators who once overlooked her.`,
      `"I never painted for the market," she says, laughing. "The market simply arrived, rather late, and found me already at work."`,
    ],
  },
];

export function getArticle(id: string | undefined) {
  return ARTICLES.find((a) => a.id === id);
}

export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// Group articles by date (descending), each group's articles preserve order
export function groupByDate(articles: Article[]) {
  const map = new Map<string, Article[]>();
  for (const a of articles) {
    if (!map.has(a.dateISO)) map.set(a.dateISO, []);
    map.get(a.dateISO)!.push(a);
  }
  return [...map.entries()].sort((a, b) => (a[0] < b[0] ? 1 : -1));
}
