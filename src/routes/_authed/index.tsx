import { noop } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { Suspense } from "react";
import MainLayout from "@/components/main-layout";
import { PageLoading } from "@/components/route-status";
import TweetComposer from "@/components/tweet/tweet-composer";
import TweetFeed from "@/components/tweet/tweet-feed";
import { TweetFeedSkeleton } from "@/components/tweet/tweet-feed-skeleton";
import { feedQuery } from "@/lib/queries";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/_authed/")({
  loader: ({ context: { queryClient } }) => {
    // Not awaited, so the page streams while the feed loads.
    void queryClient
      .infiniteQuery({ ...feedQuery, staleTime: "static" })
      .catch(noop);
  },
  head: () => ({
    meta: seo({
      title: "Home",
      description:
        "Stay updated with the latest tweets and conversations. Share your thoughts and connect with others on Twitter.",
    }),
  }),
  pendingComponent: PageLoading,
  component: Home,
});

function Home() {
  const { user } = Route.useRouteContext();

  return (
    <MainLayout>
      <div className="border-b border-border">
        <div className="p-4">
          <h1 className="text-xl font-bold">Home</h1>
        </div>
      </div>

      {/* Tweet Composer */}
      <TweetComposer user={user} />

      {/* Tweet Feed */}
      <Suspense fallback={<TweetFeedSkeleton />}>
        <TweetFeed currentUserId={user.id} />
      </Suspense>
    </MainLayout>
  );
}
