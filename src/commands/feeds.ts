import { getUserById, getUserByName } from "../lib/db/queries/users";
import { createFeed, getFeeds } from "../lib/db/queries/feeds";
import { readConfig } from "../config";
import { Feed, User } from "../lib/db/schema";
import { createFeedFollow } from "../lib/db/queries/feed-follows";
import { printFeedFollow } from "./feed-follows";

export async function handlerAddFeed(cmdName: string, ...args: string[]) {
  if (args.length !== 2) {
    throw new Error(`usage:  ${cmdName} <feed_name> <url>`);
  }
  const cfg = readConfig();
  const user = await getUserByName(cfg.currentUserName);
  if (!user) {
    throw new Error(`User ${cfg.currentUserName} not found`);
  }

  const [feedName, url] = [args[0], args[1]];

  const feed = await createFeed(feedName, url, user.id);
  if (!feed) {
    throw new Error("Error creating feed");
  }

  const feedFollow = await createFeedFollow(user.id, feed.id);

  printFeedFollow(user.name, feedFollow.feedName);

  console.log("Feed created successfully");
  printFeed(feed, user);
}

export async function handlerFeeds(_: string) {
  const feeds = await getFeeds();

  if (!feeds) {
    throw new Error("No feeds found");
  }

  for (const f of feeds) {
    const user = await getUserById(f.userId);
    if (!user) {
      throw new Error(`Failed to find user for feed ${f.id}`);
    }

    printFeed(f, user);
    console.log("-------------------------------");
  }
}

function printFeed(feed: Feed, user: User) {
  console.log(`* ID:            ${feed.id}`);
  console.log(`* Created:       ${feed.createdAt}`);
  console.log(`* Updated:       ${feed.updatedAt}`);
  console.log(`* name:          ${feed.name}`);
  console.log(`* URL:           ${feed.url}`);
  console.log(`* User:          ${user.name}`);
}
