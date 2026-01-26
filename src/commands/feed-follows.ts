import { getFeedByUrl } from "../lib/db/queries/feeds";
import {
  createFeedFollow,
  getFeedFollowsForUser,
} from "../lib/db/queries/feed-follows";
import { readConfig } from "../config";
import { getUserByName } from "../lib/db/queries/users";

export async function handlerFollow(cmdName: string, ...args: string[]) {
  if (args.length !== 1) {
    throw new Error(`usage:  ${cmdName} <url>`);
  }

  const cfg = readConfig();
  const user = await getUserByName(cfg.currentUserName);
  if (!user) {
    throw new Error(`User ${cfg.currentUserName} not found`);
  }

  const feedUrl = args[0];
  const feed = await getFeedByUrl(feedUrl);
  if (!feed) {
    throw new Error("No feed found with the url provided");
  }

  const feedFollow = await createFeedFollow(user.id, feed.id);

  console.log("Feed follow created:");
  printFeedFollow(feedFollow.userName, feedFollow.feedName);
}

export async function handlerFollowing(cmdName: string) {
  const cfg = readConfig();
  const user = await getUserByName(cfg.currentUserName);
  if (!user) {
    throw new Error(`User ${cfg.currentUserName} not found`);
  }

  const feedFollows = await getFeedFollowsForUser(user.id);
  if (feedFollows.length === 0) {
    throw new Error(`User ${user.name} is not following any feeds`);
  }

  console.log(`* User:          ${user.name}`);
  for (const f of feedFollows) {
    console.log(`* ${f.feedName}`);
  }
}

export function printFeedFollow(username: string, feedname: string) {
  console.log(`* User:         ${username}`);
  console.log(`* Feed:         ${feedname}`);
}
