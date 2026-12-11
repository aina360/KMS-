import { createHash } from "node:crypto";
import { cacheLife } from "next/cache";

export type Blog = {
  id: string;
  slug: string;
  author: string;
  tags: string[];
  /** Plain-text paragraphs taken from the feed item (description / content). */
  paragraphs: string[];
  title: string;
  excerpt: string;
  image: string;
  category: string;
  readTime: string;
  date: string;
  publishTs: number;
  url: string;
  source: string;
  accent: string;
};

const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop";

const SOURCES = [
  { url: "https://www.moneycontrol.com/rss/business.xml", name: "MoneyControl", accent: "blue" },
  { url: "https://economictimes.indiatimes.com/mf/rssfeeds/359241701.cms", name: "ET Mutual Funds", accent: "red" },
  { url: "https://www.livemint.com/rss/money", name: "Mint Money", accent: "blue" },
  { url: "https://economictimes.indiatimes.com/markets/rssfeeds/1977021501.cms", name: "ET Markets", accent: "red" },
];

const stripHtml = (html = "") => html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();

const excerptOf = (text: string, title = "", max = 150) => {
  const clean = stripHtml(text);
  if (!clean || clean.length < 40) {
    return `Read the latest update on ${title.toLowerCase()} — trends, context and what it means for long-term investors.`;
  }
  return clean.length > max ? clean.slice(0, max) + "…" : clean;
};

const toParagraphs = (html = ""): string[] =>
  html
    .replace(/<\/(p|div|li|h[1-6]|br)>/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&#8217;|&rsquo;/g, "’").replace(/&quot;/g, "\"").replace(/&#39;/g, "'")
    .split("\n")
    .map((p) => p.replace(/\s+/g, " ").trim())
    .filter((p) => p.length > 0);

const readTimeOf = (text = "") => `${Math.max(3, Math.ceil(stripHtml(text).split(" ").filter(Boolean).length / 200))} min read`;

const categorize = (text = "") => {
  const t = text.toLowerCase();
  if (t.includes("sip") || t.includes("systematic")) return "SIP & Investing";
  if (t.includes("mutual fund") || t.includes("amc") || t.includes("nfo") || t.includes("elss")) return "Mutual Funds";
  if (t.includes("sensex") || t.includes("nifty") || t.includes("stock") || t.includes("market")) return "Markets";
  if (t.includes("rbi") || t.includes("inflation") || t.includes("repo")) return "Economy";
  return "Personal Finance";
};

type Rss2JsonItem = {
  guid?: string;
  link: string;
  title: string;
  description?: string;
  content?: string;
  thumbnail?: string;
  enclosure?: { link?: string };
  pubDate?: string;
  author?: string;
  categories?: string[];
};

async function fetchFeed(source: (typeof SOURCES)[number]): Promise<Blog[]> {
  try {
    const res = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(source.url)}`, {
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return [];
    const data = (await res.json()) as { items?: Rss2JsonItem[] };
    if (!data.items) return [];
    return data.items.slice(0, 8).map((item) => {
      const ts = item.pubDate ? new Date(item.pubDate.replace(" ", "T") + (item.pubDate.includes("T") ? "" : "Z")).getTime() : NaN;
      const publishTs = Number.isNaN(ts) ? 0 : ts;
      return {
        id: item.guid || item.link,
        slug: createHash("sha1").update(item.link).digest("hex").slice(0, 12),
        author: item.author || "",
        tags: (item.categories ?? []).filter(Boolean).slice(0, 5),
        paragraphs: toParagraphs(item.content || item.description || ""),
        title: item.title,
        excerpt: excerptOf(item.description || item.content || "", item.title),
        image: item.thumbnail || item.enclosure?.link || FALLBACK_IMAGE,
        category: categorize(`${item.title} ${item.description || ""}`),
        readTime: readTimeOf(item.description || ""),
        date: publishTs ? new Date(publishTs).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" }) : "",
        publishTs,
        url: item.link,
        source: source.name,
        accent: source.accent,
      };
    });
  } catch {
    return [];
  }
}

/** Latest market / personal-finance articles from MoneyControl, ET and Mint (via rss2json). Cached for an hour. */
export async function fetchLiveBlogs(): Promise<Blog[]> {
  "use cache";
  const results = (await Promise.all(SOURCES.map(fetchFeed))).flat().filter((a) => a.title);
  const unique = results.filter((a, i, self) => i === self.findIndex((b) => b.title === a.title));
  const sorted = unique.sort((a, b) => b.publishTs - a.publishTs);
  // Don't pin a failed/empty fetch in the cache for an hour.
  if (sorted.length) cacheLife("hours");
  else cacheLife("seconds");
  return sorted;
}

export async function getBlogBySlug(slug: string): Promise<{ blog: Blog | undefined; related: Blog[] }> {
  const all = await fetchLiveBlogs();
  const blog = all.find((b) => b.slug === slug);
  const related = all.filter((b) => b.slug !== slug && (!blog || b.category === blog.category)).slice(0, 3);
  return { blog, related };
}
