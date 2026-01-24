import { XMLParser } from "fast-xml-parser";

export type RSSFeed = {
  channel: {
    title: string;
    link: string;
    description: string;
    item: RSSItem[];
  };
};

export type RSSItem = {
  title: string;
  link: string;
  description: string;
  pubDate: string;
};

export async function fetchFeed(feedURL: string): Promise<RSSFeed> {
  const options = {
    method: "GET",
    headers: {
      "User-Agent": "gator",
    },
  };

  const response = await fetch(feedURL, options);
  if (!response.ok) {
    throw new Error(
      `HTTP error! status: ${response.status} ${response.statusText}`,
    );
  }

  const data = await response.text();
  const parser = new XMLParser();
  const parsed = parser.parse(data);
  const channel = parsed.rss?.channel;
  if (!channel) {
    throw new Error(`Coudln't parse channel`);
  }

  if (
    !channel ||
    !channel.title ||
    !channel.link ||
    !channel.description ||
    !channel.item
  ) {
    throw new Error("Error: Missing channel fields");
  }

  const { title, link, description } = channel;
  const items: any[] = Array.isArray(channel.item)
    ? channel.item
    : [channel.item];

  const rssItems: RSSItem[] = [];

  for (const item of channel.item) {
    if (!item.title || !item.link || !item.description || !item.pubDate) {
      continue;
    }
    const { title, link, description, pubDate } = item;
    rssItems.push({
      title,
      link,
      description,
      pubDate,
    });
  }

  const rss: RSSFeed = {
    channel: {
      title,
      link,
      description,
      item: rssItems,
    },
  };
  return rss;
}
