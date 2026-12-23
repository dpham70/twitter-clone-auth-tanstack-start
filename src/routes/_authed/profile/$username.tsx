import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import MainLayout from "@/components/main-layout";
import ProfileContent from "@/components/profile/profile-content";
import ProfileHeader from "@/components/profile/profile-header";
import { PageLoading } from "@/components/route-status";
import {
  followStatusQuery,
  profileQuery,
  userTweetsQuery,
} from "@/lib/queries";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/_authed/profile/$username")({
  loader: async ({ context: { queryClient }, params: { username } }) => {
    // "static": render cached data at once; the hooks refresh it if stale.
    const [profile] = await Promise.all([
      queryClient.query({ ...profileQuery(username), staleTime: "static" }),
      queryClient.query({
        ...userTweetsQuery(username, "posts"),
        staleTime: "static",
      }),
    ]);

    if (profile) {
      await queryClient.query({
        ...followStatusQuery(profile.id),
        staleTime: "static",
      });
    }

    return profile;
  },
  head: ({ loaderData: user }) => {
    if (!user) {
      return {
        meta: seo({
          title: "User Not Found",
          description: "The user you're looking for doesn't exist.",
        }),
      };
    }

    return {
      meta: seo({
        title: `${user.name} (@${user.username})`,
        description:
          user.bio || `Follow ${user.name} (@${user.username}) on Twitter`,
        type: "profile",
        creator: `@${user.username}`,
        image: user.avatar
          ? {
              url: user.avatar,
              width: 400,
              height: 400,
              alt: `Profile picture of ${user.name}`,
            }
          : undefined,
      }),
    };
  },
  // The active tab is local state, so start over for each profile.
  remountDeps: ({ params }) => params,
  pendingComponent: PageLoading,
  component: ProfilePage,
});

function ProfilePage() {
  const { username } = Route.useParams();
  const { user: currentUser } = Route.useRouteContext();
  const { data: user } = useSuspenseQuery(profileQuery(username));

  if (!user) {
    return (
      <MainLayout>
        <div className="p-8 text-center">
          <h1 className="text-2xl font-bold text-red-500">User not found</h1>
          <p className="text-muted-foreground mt-2">
            The user you&apos;re looking for doesn&apos;t exist.
          </p>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      {/* The schema's follower/following relation names are inverted, hence the
          swapped counts. */}
      <ProfileHeader
        user={user}
        currentUser={currentUser}
        followerCount={user._count.following}
        followingCount={user._count.followers}
      />
      <ProfileContent
        username={username}
        tweetCount={user.postsCount}
        replyCount={user.repliesCount}
        likeCount={user._count.likes}
        retweetCount={user._count.retweets}
        currentUserId={currentUser.id}
      />
    </MainLayout>
  );
}
