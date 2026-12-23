import type { Prisma } from "./generated/prisma/client";

export const authorSelect = {
  id: true,
  name: true,
  username: true,
  avatar: true,
} satisfies Prisma.UserSelect;

/** Relations needed to render a tweet card. */
export const tweetInclude = {
  author: { select: authorSelect },
  likes: true,
  retweets: true,
} satisfies Prisma.TweetInclude;
