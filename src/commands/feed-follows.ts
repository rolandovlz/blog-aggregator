import { getFeedByUrl } from "../lib/db/queries/feeds";
import {
  createFeedFollow,
  getFeedFollowsForUser,
} from "../lib/db/queries/feed-follows";
import { readConfig } from "../config";
import { getUserByName } from "../lib/db/queries/users";
import { User } from "../lib/db/schema";

export async function handlerFollow(
  cmdName: string,
  user: User,
  ...args: string[]
) {
  if (args.length !== 1) {
    throw new Error(`usage:  ${cmdName} <url>`);
  }

  const cfg = readConfig();

  const feedUrl = args[0];
  const feed = await getFeedByUrl(feedUrl);
  if (!feed) {
    throw new Error("No feed found with the url provided");
  }

  const feedFollow = await createFeedFollow(user.id, feed.id);

  console.log("Feed follow created:");
  printFeedFollow(feedFollow.userName, feedFollow.feedName);
}

export async function handlerFollowing(_: string, user: User) {
  const cfg = readConfig();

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
