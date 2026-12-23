import type { NotificationType } from "../generated/prisma/enums";
import { prisma } from "../prisma.server";

const DEDUPE_WINDOW_MS = 24 * 60 * 60 * 1000;

/** Server-only: deliberately not a server function, so clients can't call it. */
export async function createNotification(
  type: NotificationType,
  recipientId: string,
  actorId: string,
  tweetId?: string,
) {
  if (actorId === recipientId) return;

  try {
    const existingNotification = await prisma.notification.findFirst({
      where: {
        type,
        recipientId,
        actorId,
        tweetId: tweetId ?? null,
        createdAt: { gte: new Date(Date.now() - DEDUPE_WINDOW_MS) },
      },
    });

    if (existingNotification) return;

    await prisma.notification.create({
      data: { type, recipientId, actorId, tweetId },
    });
  } catch (err) {
    // A failed notification must not fail the action that triggered it.
    console.error("Error creating notification:", err);
  }
}

export async function notifyTweetAuthor(
  type: NotificationType,
  tweetId: string,
  actorId: string,
) {
  const tweet = await prisma.tweet.findUnique({
    where: { id: tweetId },
    select: { authorId: true },
  });

  if (tweet) {
    await createNotification(type, tweet.authorId, actorId, tweetId);
  }
}
