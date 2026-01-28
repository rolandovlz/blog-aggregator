import { getFeedByUrl } from "../lib/db/queries/feeds";
import {
  createFeedFollow,
  deleteFeedFollow,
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
  const feedFollows = await getFeedFollowsForUser(user.id);
  if (feedFollows.length === 0) {
    console.log(`User ${user.name} is not following any feeds`);
    return;
  }

  console.log(`* User:          ${user.name}`);
  for (const f of feedFollows) {
    console.log(`* ${f.feedName}`);
  }
}

export async function handlerUnfollow(
  cmdName: string,
  user: User,
  ...args: string[]
) {
  if (args.length !== 1) {
    throw new Error(`usage: ${cmdName} <url>`);
  }

  const feedUrl = args[0];
  const feed = await getFeedByUrl(feedUrl);
  if (!feed) {
    throw new Error(`Feed not found for url ${feedUrl}`);
  }

  const result = await deleteFeedFollow(user.id, feed.id);
  if (!result) {
    throw new Error(`Failed to unfollow feed: ${feedUrl}`);
  }

  console.log(`%s unfollowed successfully!`, feed.name);
}

export function printFeedFollow(username: string, feedname: string) {
  console.log(`* User:         ${username}`);
  console.log(`* Feed:         ${feedname}`);
}
