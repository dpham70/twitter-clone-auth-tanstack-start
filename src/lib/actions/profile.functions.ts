import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { authMiddleware } from "../auth/auth-middleware";
import { prisma } from "../prisma.server";
import { read } from "../read.server";
import { tweetInclude } from "../tweet-include.server";
import { createNotification } from "./notifications.server";

const usernameSchema = z.object({ username: z.string() });
const userIdSchema = z.object({ userId: z.string() });

/** Returns `null` when the user doesn't exist. */
export const getUserProfile = createServerFn({ method: "GET" })
  .validator(usernameSchema)
  .handler(({ data }) =>
    read("Failed to fetch user profile", async () => {
      const user = await prisma.user.findUnique({
        where: { username: data.username },
        // Query data is sent to the browser: never expose other users' emails
        // or whether they use two-factor.
        omit: { email: true, emailVerified: true, twoFactorEnabled: true },
        include: {
          _count: {
            select: {
              tweets: true,
              likes: true,
              retweets: true,
              followers: true,
              following: true,
            },
          },
        },
      });

      if (!user) return null;

      const [postsCount, repliesCount] = await Promise.all([
        prisma.tweet.count({ where: { authorId: user.id, parentId: null } }),
        prisma.tweet.count({
          where: { authorId: user.id, parentId: { not: null } },
        }),
      ]);

      return { ...user, postsCount, repliesCount };
    }),
  );

export const updateUserProfile = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(
    z.object({
      name: z.string(),
      username: z.string().nullish(),
      bio: z.string().optional(),
      avatar: z.string().optional(),
      banner: z.string().optional(),
    }),
  )
  .handler(async ({ data, context }) => {
    try {
      if (data.username !== context.user.username) {
        const existingUser = await prisma.user.findUnique({
          where: { username: data.username || undefined },
        });

        if (existingUser) {
          return { success: false as const, error: "Username is already taken" };
        }
      }

      await prisma.user.update({
        where: { id: context.user.id },
        data: {
          name: data.name,
          username: data.username,
          bio: data.bio,
          avatar: data.avatar,
          image: data.banner, // Using image field for banner
        },
      });

      return { success: true as const };
    } catch (err) {
      console.error("Error updating user profile:", err);
      return { success: false as const, error: "Failed to update profile" };
    }
  });

export const followUser = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(userIdSchema)
  .handler(async ({ data, context }) => {
    const followerId = context.user.id;
    const followingId = data.userId;

    if (followerId === followingId) {
      return { success: false as const, error: "Cannot follow yourself" };
    }

    try {
      const existingFollow = await prisma.follow.findUnique({
        where: { followingId_followerId: { followerId, followingId } },
      });

      if (existingFollow) {
        await prisma.follow.delete({ where: { id: existingFollow.id } });
        return { success: true as const, action: "unfollowed" as const };
      }

      await prisma.follow.create({ data: { followerId, followingId } });
      await createNotification("FOLLOW", followingId, followerId);

      return { success: true as const, action: "followed" as const };
    } catch (err) {
      console.error("Error following user:", err);
      return { success: false as const, error: "Failed to follow user" };
    }
  });

export const checkFollowStatus = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .validator(userIdSchema)
  .handler(({ data, context }) =>
    read("Failed to fetch follow status", async () => {
      const follow = await prisma.follow.findUnique({
        where: {
          followingId_followerId: {
            followerId: context.user.id,
            followingId: data.userId,
          },
        },
      });

      return follow !== null;
    }),
  );

export const getUserTweets = createServerFn({ method: "GET" })
  .validator(usernameSchema)
  .handler(({ data }) =>
    read("Failed to fetch tweets", () =>
      prisma.tweet.findMany({
        where: { author: { username: data.username }, parentId: null },
        include: tweetInclude,
        orderBy: { createdAt: "desc" },
      })),
  );

export const getUserReplies = createServerFn({ method: "GET" })
  .validator(usernameSchema)
  .handler(({ data }) =>
    read("Failed to fetch tweets", () =>
      prisma.tweet.findMany({
        where: { author: { username: data.username }, parentId: { not: null } },
        include: tweetInclude,
        orderBy: { createdAt: "desc" },
      })),
  );

export const getUserLikes = createServerFn({ method: "GET" })
  .validator(usernameSchema)
  .handler(({ data }) =>
    read("Failed to fetch tweets", async () => {
      const rows = await prisma.like.findMany({
        where: { user: { username: data.username } },
        include: { tweet: { include: tweetInclude } },
        orderBy: { createdAt: "desc" },
      });

      return rows.map((row) => row.tweet);
    }),
  );

export const getUserRetweets = createServerFn({ method: "GET" })
  .validator(usernameSchema)
  .handler(({ data }) =>
    read("Failed to fetch tweets", async () => {
      const rows = await prisma.retweet.findMany({
        where: { user: { username: data.username } },
        include: { tweet: { include: tweetInclude } },
        orderBy: { createdAt: "desc" },
      });

      return rows.map((row) => row.tweet);
    }),
  );
