import { NextResponse } from "next/server";

export const revalidate = 3600; // revalidate every hour

interface RSSItem {
  title: string;
  link: string;
  pubDate: string;
  thumbnail?: string;
  description: string;
  categories: string[];
}

export async function GET() {
  try {
    const res = await fetch(
      "https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@shraddharao_",
      { next: { revalidate: 3600 } }
    );

    if (!res.ok) {
      return NextResponse.json({ items: [] });
    }

    const data = await res.json();

    const items: RSSItem[] = (data.items ?? []).slice(0, 6).map((item: Record<string, unknown>) => ({
      title: item.title as string,
      link: item.link as string,
      pubDate: item.pubDate as string,
      thumbnail: item.thumbnail as string | undefined,
      description: (item.description as string ?? "").replace(/<[^>]*>/g, "").slice(0, 200),
      categories: (item.categories as string[] | undefined) ?? [],
    }));

    return NextResponse.json({ items });
  } catch {
    return NextResponse.json({ items: [] });
  }
}
