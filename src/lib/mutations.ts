import {
  type QueryClient,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { isRedirect, useRouter } from "@tanstack/react-router";
import toast from "react-hot-toast";
import { useCurrentUser } from "@/hooks/use-current-user";
import { markAllNotificationsAsRead } from "./actions/notifications.functions";
import { followUser, updateUserProfile } from "./actions/profile.functions";
import {
  createReplyTweet,
  createTweet,
  likeTweet,
  retweetTweet,
} from "./actions/tweets.functions";
import {
  feedQuery,
  followStatusQuery,
  queryKeys,
  tweetQuery,
  type TweetWithRelations,
  unreadCountQuery,
} from "./queries";

/**
 * Turns a `{ success: false }` result into a rejection, so `onError` runs.
 *
 * Server functions are called directly, without `useServerFn`: the router's
 * Query integration already follows the redirect thrown for expired sessions.
 */
async function unwrap<T extends { success: boolean }>(promise: Promise<T>) {
  const result = await promise;
  if (!result.success) {
    throw new Error(
      "error" in result ? String(result.error) : "Something went wrong",
    );
  }
  return result as Extract<T, { success: true }>;
}

function toastError(err: unknown, message: string) {
  if (!isRedirect(err)) toast.error(message);
}

/** Applies `update` to a tweet everywhere it is cached. */
function patchTweet(
  queryClient: QueryClient,
  tweetId: string,
  update: (tweet: TweetWithRelations) => TweetWithRelations,
) {
  const patch = (tweet: TweetWithRelations) =>
    tweet.id === tweetId ? update(tweet) : tweet;

  queryClient.setQueryData(
    feedQuery.queryKey,
    (feed) =>
      feed && {
        ...feed,
        pages: feed.pages.map((page) => ({
          ...page,
          tweets: page.tweets.map(patch),
        })),
      },
  );
  queryClient.setQueryData(
    tweetQuery(tweetId).queryKey,
    (tweet) => tweet && patch(tweet),
  );
  for (const kind of ["replies", "user"]) {
    queryClient.setQueriesData<TweetWithRelations[]>(
      { queryKey: [...queryKeys.tweets.all, kind] },
      (tweets) => tweets?.map(patch),
    );
  }
}

const reactions = {
  likes: {
    toggle: async (tweetId: string) => {
      const result = await unwrap(likeTweet({ data: { tweetId } }));
      return result.action === "liked";
    },
    error: "Failed to like tweet",
  },
  retweets: {
    toggle: async (tweetId: string) => {
      const result = await unwrap(retweetTweet({ data: { tweetId } }));
      return result.action === "retweeted";
    },
    error: "Failed to retweet",
  },
} as const;

/** Optimistic like or retweet. Call `mutate(true)` to add, `false` to remove. */
export function useToggleReaction(
  tweetId: string,
  kind: keyof typeof reactions,
) {
  const queryClient = useQueryClient();
  const user = useCurrentUser();
  const { toggle, error } = reactions[kind];

  function setActive(active: boolean) {
    patchTweet(queryClient, tweetId, (tweet) => {
      const others = tweet[kind].filter((r) => r.userId !== user.id);
      const own = {
        id: `optimistic-${user.id}`,
        userId: user.id,
        tweetId,
        createdAt: new Date(),
      };
      return { ...tweet, [kind]: active ? [...others, own] : others };
    });
  }

  return useMutation({
    // The server toggles, so quick repeat clicks must be sent in order.
    scope: { id: `${kind}-${tweetId}` },
    mutationFn: () => toggle(tweetId),
    onMutate: async (active: boolean) => {
      // A refetch that started earlier must not overwrite the optimistic value.
      await queryClient.cancelQueries({
        queryKey: queryKeys.tweets.all,
        predicate: (query) => query.state.data !== undefined,
      });
      setActive(active);
    },
    onError: (err, active) => {
      setActive(!active);
      toastError(err, error);
    },
    onSuccess: (isActive, active) => {
      // Differs only if the user already reacted elsewhere, e.g. another tab.
      if (isActive !== active) setActive(isActive);

      if (!user.username) return;
      // Every list is already patched. Only this user's own tab gains or loses
      // a tweet, and it can wait for the next visit.
      queryClient.invalidateQueries({
        queryKey: queryKeys.tweets.user(user.username, kind),
        refetchType: "none",
      });
      queryClient.invalidateQueries({
        queryKey: queryKeys.profile(user.username),
      });
    },
  });
}

interface NewTweet {
  content: string;
  imageUrl?: string;
}

export function useCreateTweet() {
  const queryClient = useQueryClient();
  const { username } = useCurrentUser();

  return useMutation({
    mutationFn: (data: NewTweet) => unwrap(createTweet({ data })),
    onSuccess: () => {
      // Keep only the first page, so the refetch is a single request.
      queryClient.setQueryData(
        feedQuery.queryKey,
        (feed) =>
          feed && {
            pages: feed.pages.slice(0, 1),
            pageParams: feed.pageParams.slice(0, 1),
          },
      );
      queryClient.invalidateQueries({ queryKey: queryKeys.tweets.feed });

      if (!username) return;
      queryClient.invalidateQueries({
        queryKey: queryKeys.tweets.user(username, "posts"),
      });
      queryClient.invalidateQueries({ queryKey: queryKeys.profile(username) });
    },
    onError: (err) => toastError(err, "Failed to create tweet"),
  });
}

export function useReplyToTweet(tweetId: string) {
  const queryClient = useQueryClient();
  const { username } = useCurrentUser();

  return useMutation({
    mutationFn: (data: NewTweet) =>
      unwrap(createReplyTweet({ data: { ...data, tweetId } })),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.tweets.replies(tweetId),
      });
      queryClient.invalidateQueries({ queryKey: queryKeys.tweets.feed });

      if (!username) return;
      queryClient.invalidateQueries({
        queryKey: queryKeys.tweets.user(username, "replies"),
      });
      queryClient.invalidateQueries({ queryKey: queryKeys.profile(username) });
    },
    onError: (err) => toastError(err, "Error replying to tweet."),
  });
}

export function useToggleFollow(userId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => unwrap(followUser({ data: { userId } })),
    onSuccess: (result) => {
      queryClient.setQueryData(
        followStatusQuery(userId).queryKey,
        result.action === "followed",
      );
      // Both users' follower counts changed.
      queryClient.invalidateQueries({ queryKey: queryKeys.profiles });
    },
    onError: (err) => toastError(err, "Error following account."),
  });
}

type ProfileUpdate = Parameters<typeof updateUserProfile>[0]["data"];

export function useUpdateProfile() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const { username: currentUsername } = useCurrentUser();

  return useMutation({
    mutationFn: (data: ProfileUpdate) => unwrap(updateUserProfile({ data })),
    onSuccess: async (_result, { username }) => {
      const newUsername =
        username && username !== currentUsername ? username : undefined;

      if (newUsername) {
        // Drop any "user not found" cached before the name was taken.
        queryClient.removeQueries({ queryKey: queryKeys.profile(newUsername) });
      }

      // The user's name and avatar are embedded in all of these. On a rename the
      // current profile no longer exists, so leave it alone and navigate away.
      const refetchType = newUsername ? "none" : "active";
      await Promise.all(
        [
          queryKeys.session,
          queryKeys.profiles,
          queryKeys.tweets.all,
          queryKeys.notifications.all,
        ].map((queryKey) =>
          queryClient.invalidateQueries({ queryKey, refetchType }),
        ),
      );

      if (newUsername) {
        await router.navigate({
          to: "/profile/$username",
          params: { username: newUsername },
          replace: true,
        });
      } else {
        // Reruns `_authed`'s beforeLoad, which feeds the sidebar.
        await router.invalidate();
      }
    },
    onError: (err) =>
      toastError(
        err,
        err instanceof Error ? err.message : "Failed to update profile",
      ),
  });
}

export function useMarkNotificationsRead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => unwrap(markAllNotificationsAsRead()),
    onSuccess: async () => {
      // A count requested before the update would bring the badge back.
      await queryClient.cancelQueries({ queryKey: unreadCountQuery.queryKey });
      queryClient.setQueryData(unreadCountQuery.queryKey, 0);
      queryClient.invalidateQueries({
        queryKey: queryKeys.notifications.list,
        refetchType: "none",
      });
    },
    onError: (err) => toastError(err, "Failed to mark notifications as read"),
  });
}
