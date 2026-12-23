import { createServerFn } from "@tanstack/react-start";
import { authMiddleware } from "../auth/auth-middleware";
import { getSession } from "../auth/session.server";
import { prisma } from "../prisma.server";
import { read } from "../read.server";
import { authorSelect } from "../tweet-include.server";

export const getNotifications = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(({ context }) =>
    read("Failed to fetch notifications", () =>
      prisma.notification.findMany({
        where: { recipientId: context.user.id },
        include: {
          actor: { select: authorSelect },
          tweet: { include: { author: { select: authorSelect } } },
        },
        orderBy: { createdAt: "desc" },
      }),
    ),
  );

export const getUnreadNotificationCount = createServerFn({
  method: "GET",
}).handler(async () => {
  const session = await getSession();
  if (!session) return 0;

  return read("Failed to fetch notifications count", () =>
    prisma.notification.count({
      where: { recipientId: session.user.id, read: false },
    }),
  );
});

export const markAllNotificationsAsRead = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    try {
      await prisma.notification.updateMany({
        where: { recipientId: context.user.id, read: false },
        data: { read: true },
      });

      return { success: true as const };
    } catch (err) {
      console.error("Error marking notifications as read:", err);
      return {
        success: false as const,
        error: "Failed to mark notifications as read",
      };
    }
  });
