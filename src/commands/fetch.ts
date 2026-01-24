import { fetchFeed, RSSFeed } from "src/lib/rss";

export async function handlerAgg(_: string) {
  const baseUrl = "https://www.wagslane.dev/index.xml";
  const feed: RSSFeed = await fetchFeed(baseUrl);

  console.log(JSON.stringify(feed, null, 2));
}
