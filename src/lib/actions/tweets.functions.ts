import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { authMiddleware } from "../auth/auth-middleware";
import { prisma } from "../prisma.server";
import { read } from "../read.server";
import { tweetInclude } from "../tweet-include.server";
import { notifyTweetAuthor } from "./notifications.server";

const tweetIdSchema = z.object({ tweetId: z.string() });
const newTweetSchema = z.object({
  content: z.string(),
  imageUrl: z.string().optional(),
});

export const createTweet = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(newTweetSchema)
  .handler(async ({ data, context }) => {
    try {
      const tweet = await prisma.tweet.create({
        data: { ...data, authorId: context.user.id },
      });

      return { success: true as const, tweet };
    } catch (err) {
      console.error("Error creating tweet:", err);
      return { success: false as const, error: "Failed to tweet" };
    }
  });

export const createReplyTweet = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(newTweetSchema.extend(tweetIdSchema.shape))
  .handler(async ({ data: { tweetId, content, imageUrl }, context }) => {
    try {
      const tweet = await prisma.tweet.create({
        data: {
          content,
          imageUrl,
          authorId: context.user.id,
          parentId: tweetId,
        },
      });

      await notifyTweetAuthor("REPLY", tweetId, context.user.id);

      return { success: true as const, tweet };
    } catch (err) {
      console.error("Error creating tweet:", err);
      return { success: false as const, error: "Failed to tweet" };
    }
  });

/** Returns `null` when the tweet doesn't exist. */
export const getTweetById = createServerFn({ method: "GET" })
  .validator(tweetIdSchema)
  .handler(({ data }) =>
    read("Failed to fetch tweet", () =>
      prisma.tweet.findUnique({
        where: { id: data.tweetId },
        include: tweetInclude,
      }),
    ),
  );

export const likeTweet = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(tweetIdSchema)
  .handler(async ({ data: { tweetId }, context }) => {
    const userId = context.user.id;

    try {
      const existingLike = await prisma.like.findUnique({
        where: { userId_tweetId: { userId, tweetId } },
      });

      if (existingLike) {
        await prisma.like.delete({ where: { id: existingLike.id } });
        return { success: true as const, action: "unliked" as const };
      }

      await prisma.like.create({ data: { userId, tweetId } });
      await notifyTweetAuthor("LIKE", tweetId, userId);

      return { success: true as const, action: "liked" as const };
    } catch (err) {
      console.error("Error liking tweet:", err);
      return { success: false as const, error: "Failed to like tweet" };
    }
  });

export const retweetTweet = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(tweetIdSchema)
  .handler(async ({ data: { tweetId }, context }) => {
    const userId = context.user.id;

    try {
      const existingRetweet = await prisma.retweet.findUnique({
        where: { userId_tweetId: { userId, tweetId } },
      });

      if (existingRetweet) {
        await prisma.retweet.delete({ where: { id: existingRetweet.id } });
        return { success: true as const, action: "undo-retweet" as const };
      }

      await prisma.retweet.create({ data: { userId, tweetId } });
      await notifyTweetAuthor("RETWEET", tweetId, userId);

      return { success: true as const, action: "retweeted" as const };
    } catch (err) {
      console.error("Error retweeting tweet:", err);
      return { success: false as const, error: "Failed to retweet tweet" };
    }
  });

export const getTweetReplies = createServerFn({ method: "GET" })
  .validator(tweetIdSchema)
  .handler(({ data }) =>
    read("Failed to fetch tweet replies", () =>
      prisma.tweet.findMany({
        where: { parentId: data.tweetId },
        include: tweetInclude,
      }),
    ),
  );

export const getPaginatedTweets = createServerFn({ method: "GET" })
  .validator(
    z.object({
      page: z.number().int().min(1),
      limit: z.number().int().min(1).max(50),
    }),
  )
  .handler(({ data: { page, limit } }) =>
    read("Failed to fetch tweets", async () => {
      const skip = (page - 1) * limit;

      const [tweets, totalCount] = await Promise.all([
        prisma.tweet.findMany({
          skip,
          take: limit,
          include: tweetInclude,
          orderBy: { createdAt: "desc" },
        }),
        prisma.tweet.count(),
      ]);

      return { tweets, page, hasMore: skip + tweets.length < totalCount };
    }),
  );
