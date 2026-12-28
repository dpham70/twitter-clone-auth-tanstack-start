import { useSuspenseQuery } from "@tanstack/react-query";
import { Navigate, createFileRoute, redirect } from "@tanstack/react-router";
import MainLayout from "@/components/main-layout";
import { PageLoading } from "@/components/route-status";
import TweetDetail from "@/components/tweet/tweet-detail";
import { tweetQuery, tweetRepliesQuery } from "@/lib/queries";
import { seo } from "@/lib/seo";

const MAX_DESCRIPTION_LENGTH = 160;

export const Route = createFileRoute("/_authed/tweet/$id")({
  loader: async ({ context: { queryClient }, params: { id } }) => {
    // "static": render cached data at once; the hooks refresh it if stale.
    const [tweet] = await Promise.all([
      queryClient.query({ ...tweetQuery(id), staleTime: "static" }),
      queryClient.query({ ...tweetRepliesQuery(id), staleTime: "static" }),
    ]);

    if (!tweet) {
      throw redirect({ to: "/" });
    }

    return tweet;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};

    const { content, author, imageUrl, createdAt } = loaderData;

    return {
      meta: [
        ...seo({
          title: `${author.name} (@${author.username})`,
          description:
            content.length > MAX_DESCRIPTION_LENGTH
              ? `${content.substring(0, MAX_DESCRIPTION_LENGTH)}...`
              : content,
          type: "article",
          card: imageUrl ? "summary_large_image" : "summary",
          creator: `@${author.username}`,
          image: imageUrl
            ? {
                url: imageUrl,
                width: 800,
                height: 600,
                alt: `Tweet image by ${author.name}`,
              }
            : undefined,
        }),
        {
          property: "article:published_time",
          content: createdAt.toISOString(),
        },
        { property: "article:author", content: author.name },
      ],
    };
  },
  remountDeps: ({ params }) => params,
  pendingComponent: PageLoading,
  component: TweetPage,
});

function TweetPage() {
  const { user } = Route.useRouteContext();
  const { id } = Route.useParams();
  const { data: tweet } = useSuspenseQuery(tweetQuery(id));
  const { data: replies } = useSuspenseQuery(tweetRepliesQuery(id));

  // Deleted since it was cached.
  if (!tweet) return <Navigate to="/" replace />;

  return (
    <MainLayout>
      <TweetDetail tweet={tweet} replies={replies} currentUserId={user.id} />
    </MainLayout>
  );
}
