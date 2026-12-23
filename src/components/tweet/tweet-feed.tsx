import { useSuspenseInfiniteQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { useEffect, useMemo } from "react";
import { feedQuery } from "@/lib/queries";
import Tweet from "../tweet";
import { Button } from "../ui/button";

export default function TweetFeed({
  currentUserId,
}: {
  currentUserId: string;
}) {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetching,
    isFetchingNextPage,
    isFetchNextPageError,
  } = useSuspenseInfiniteQuery(feedQuery);

  const tweets = useMemo(() => {
    // Offsets shift when new tweets arrive, so pages can overlap.
    const all = data.pages.flatMap((page) => page.tweets);
    return [...new Map(all.map((tweet) => [tweet.id, tweet])).values()];
  }, [data]);

  // After an error, wait for "Try again": the spinner disappearing moves the
  // scroll position, which would otherwise trigger failing requests in a loop.
  const canAutoLoad = hasNextPage && !isFetching && !isFetchNextPageError;

  useEffect(() => {
    const mainElement = document.querySelector("main");
    if (!mainElement || !canAutoLoad) return;

    function loadMoreAtBottom() {
      const { scrollTop, scrollHeight, clientHeight } = mainElement!;

      if (scrollTop + clientHeight >= scrollHeight - 100) {
        fetchNextPage();
      }
    }

    mainElement.addEventListener("scroll", loadMoreAtBottom);
    // The user may already be at the bottom, e.g. after scrolling while the page
    // was hydrating, or on a screen taller than the first page of tweets.
    loadMoreAtBottom();

    return () => mainElement.removeEventListener("scroll", loadMoreAtBottom);
  }, [canAutoLoad, fetchNextPage]);

  return (
    <div className="divide-y divide-border">
      {tweets.length > 0 ? (
        tweets.map((tweet) => (
          <Tweet key={tweet.id} tweet={tweet} currentUserId={currentUserId} />
        ))
      ) : (
        <div className="p-8 text-center text-muted-foreground">
          <p>No tweets yet. Be the first to tweet!</p>
        </div>
      )}

      {isFetchingNextPage && (
        <div className="flex justify-center p-4">
          <Loader2 className="h-6 w-6 animate-spin" />
        </div>
      )}

      {isFetchNextPageError && (
        <div className="p-4 text-center text-muted-foreground">
          <p className="mb-2">Failed to load more tweets</p>
          <Button variant="outline" onClick={() => fetchNextPage()}>
            Try again
          </Button>
        </div>
      )}
    </div>
  );
}
