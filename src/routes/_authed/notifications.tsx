import MainLayout from "@/components/main-layout";
import NotificationObserver from "@/components/notifications/notification-observer";
import { PageLoading } from "@/components/route-status";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { formatTimeAgo } from "@/lib/format-tweet-date";
import type { NotificationType } from "@/lib/generated/prisma/enums";
import { getInitials } from "@/lib/get-initials";
import { Heart, MessageCircle, Repeat2, UserPlus } from "lucide-react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Link, createFileRoute } from "@tanstack/react-router";
import { notificationsQuery } from "@/lib/queries";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/_authed/notifications")({
  loader: async ({ context: { queryClient } }) => {
    await queryClient.query({ ...notificationsQuery, staleTime: "static" });
  },
  head: () => ({
    meta: [
      ...seo({
        title: "Notifications",
        description:
          "Stay updated with all your notifications. See who liked, retweeted, replied to your tweets, or started following you.",
      }),
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  pendingComponent: PageLoading,
  component: NotificationsPage,
});

function NotificationsPage() {
  const { data: notifications } = useSuspenseQuery(notificationsQuery);

  function getNotificationIcon(type: NotificationType) {
    switch (type) {
      case "LIKE":
        return <Heart className="h-5 w-5 text-red-500" />;
      case "RETWEET":
        return <Repeat2 className="h-5 w-5 text-green-500" />;
      case "REPLY":
        return <MessageCircle className="h-5 w-5 text-blue-500" />;
      case "FOLLOW":
        return <UserPlus className="h-5 w-5 text-purple-500" />;
      default:
        return <Heart className="h-5 w-5 text-red-500" />;
    }
  }

  function getNotificationText(type: NotificationType, actorName: string) {
    switch (type) {
      case "LIKE":
        return `${actorName} liked your tweet`;
      case "RETWEET":
        return `${actorName} retweeted your tweet`;
      case "REPLY":
        return `${actorName} replied your tweet`;
      case "FOLLOW":
        return `${actorName} started following you`;
      default:
        return `${actorName} liked your tweet`;
    }
  }

  return (
    <MainLayout>
      <NotificationObserver />
      <div className="sticky top-0 bg-background/80 backdrop-blur-sm border-b border-border p-4 z-55">
        <h1 className="text-xl font-bold">Notifications</h1>
      </div>

      {notifications.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-64 px-4 text-center">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
            <Heart className="h-8 w-8 text-muted-foreground" />
          </div>
          <h2 className="text-xl font-semibold mb-2">No notifications yet</h2>
          <p className="text-muted-foreground">
            When someone likes, retweets, or replies to your tweets, you&apos;ll
            see it here.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-border">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className={`p-4 hover:bg-muted/50 transition-colors ${
                !notification.read ? "bg-blue-50/50 dark:bg-blue-950/20" : ""
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  {getNotificationIcon(notification.type)}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={notification.actor.avatar ?? ""} />
                      <AvatarFallback>
                        {getInitials(notification.actor.name)}
                      </AvatarFallback>
                    </Avatar>

                    <div className="min-w-0 flex-1 wrap-anywhere">
                      <p className="text-sm">
                        <Link
                          to="/profile/$username"
                          params={{ username: notification.actor.username ?? "" }}
                          className="font-semibold hover:underline"
                        >
                          {notification.actor.name}
                        </Link>{" "}
                        <span className="text-muted-foreground">
                          {getNotificationText(
                            notification.type,
                            notification.actor.name,
                          )}
                        </span>
                      </p>

                      <p
                        className="text-xs text-muted-foreground mt-1"
                        suppressHydrationWarning
                      >
                        {formatTimeAgo(new Date(notification.createdAt))}
                      </p>
                    </div>
                  </div>

                  {notification.tweet && (
                    <div className="mt-3 sm:ml-10">
                      <div className="bg-muted/50 rounded-lg p-3">
                        <div className="flex items-center space-x-2 mb-2">
                          <Avatar className="h-6 w-6">
                            <AvatarImage
                              src={notification.tweet.author.avatar || ""}
                            />
                            <AvatarFallback>
                              {getInitials(notification.actor.name)}
                            </AvatarFallback>
                          </Avatar>
                          <Link
                            to="/profile/$username"
                            params={{
                              username: notification.tweet.author.username ?? "",
                            }}
                            className="min-w-0 truncate text-sm font-semibold hover:underline"
                          >
                            {notification.tweet.author.name}
                          </Link>
                          <span className="min-w-0 shrink-[999] truncate text-xs text-muted-foreground">
                            @{notification.tweet.author.username}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-3 wrap-anywhere">
                          {notification.tweet.content}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </MainLayout>
  );
}
