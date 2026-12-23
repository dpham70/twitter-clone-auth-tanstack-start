import { infiniteQueryOptions, queryOptions } from "@tanstack/react-query";
import {
  getNotifications,
  getUnreadNotificationCount,
} from "./actions/notifications.functions";
import {
  checkFollowStatus,
  getUserLikes,
  getUserProfile,
  getUserReplies,
  getUserRetweets,
  getUserTweets,
} from "./actions/profile.functions";
import {
  getPaginatedTweets,
  getTweetById,
  getTweetReplies,
} from "./actions/tweets.functions";
import { getSessionUser } from "./auth/auth.functions";

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const FEED_PAGE_SIZE = 10;

/**
 * Hierarchical keys: invalidating a prefix (e.g. `tweets.all`) covers every
 * query below it.
 */
export const queryKeys = {
  session: ["session"],
  tweets: {
    all: ["tweets"],
    feed: ["tweets", "feed"],
    detail: (id: string) => ["tweets", "detail", id],
    replies: (id: string) => ["tweets", "replies", id],
    user: (username: string, tab: ProfileTab) => [
      "tweets",
      "user",
      username,
      tab,
    ],
  },
  profiles: ["profile"],
  profile: (username: string) => ["profile", username],
  followStatus: (userId: string) => ["follow-status", userId],
  notifications: {
    all: ["notifications"],
    list: ["notifications", "list"],
    unreadCount: ["notifications", "unread-count"],
  },
} as const;

export type TweetWithRelations = NonNullable<
  Awaited<ReturnType<typeof getTweetById>>
>;

const userTweetFetchers = {
  posts: getUserTweets,
  replies: getUserReplies,
  likes: getUserLikes,
  retweets: getUserRetweets,
};

export type ProfileTab = keyof typeof userTweetFetchers;

export const sessionQuery = queryOptions({
  queryKey: queryKeys.session,
  queryFn: () => getSessionUser(),
  staleTime: MINUTE,
});

export const feedQuery = infiniteQueryOptions({
  queryKey: queryKeys.tweets.feed,
  queryFn: ({ pageParam }) =>
    getPaginatedTweets({ data: { page: pageParam, limit: FEED_PAGE_SIZE } }),
  initialPageParam: 1,
  getNextPageParam: (lastPage) =>
    lastPage.hasMore ? lastPage.page + 1 : undefined,
  staleTime: MINUTE,
  // A refetch reloads every page scrolled so far: too costly on each focus.
  refetchOnWindowFocus: false,
});

export const tweetQuery = (tweetId: string) =>
  queryOptions({
    queryKey: queryKeys.tweets.detail(tweetId),
    queryFn: () => getTweetById({ data: { tweetId } }),
    staleTime: 5 * MINUTE,
  });

export const tweetRepliesQuery = (tweetId: string) =>
  queryOptions({
    queryKey: queryKeys.tweets.replies(tweetId),
    queryFn: () => getTweetReplies({ data: { tweetId } }),
    staleTime: 5 * MINUTE,
  });

export const userTweetsQuery = (username: string, tab: ProfileTab) =>
  queryOptions({
    queryKey: queryKeys.tweets.user(username, tab),
    queryFn: () => userTweetFetchers[tab]({ data: { username } }),
    staleTime: 5 * MINUTE,
  });

export const profileQuery = (username: string) =>
  queryOptions({
    queryKey: queryKeys.profile(username),
    queryFn: () => getUserProfile({ data: { username } }),
    staleTime: 30 * MINUTE,
  });

export const followStatusQuery = (userId: string) =>
  queryOptions({
    queryKey: queryKeys.followStatus(userId),
    queryFn: () => checkFollowStatus({ data: { userId } }),
    staleTime: 5 * MINUTE,
  });

export const notificationsQuery = queryOptions({
  queryKey: queryKeys.notifications.list,
  queryFn: () => getNotifications(),
  staleTime: MINUTE,
});

export const unreadCountQuery = queryOptions({
  queryKey: queryKeys.notifications.unreadCount,
  queryFn: () => getUnreadNotificationCount(),
  staleTime: 30 * SECOND,
});
