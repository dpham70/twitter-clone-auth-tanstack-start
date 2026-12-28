import { formatTimeAgo } from "@/lib/format-tweet-date";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { Heart, MessageCircle, Repeat2, Share } from "lucide-react";
import { getInitials } from "@/lib/get-initials";
import { CloudinaryImage } from "./cloudinary-image";
import TweetComposer from "./tweet/tweet-composer";
import { useState } from "react";
import { useLocation, useRouter } from "@tanstack/react-router";
import { useReplyToTweet, useToggleReaction } from "@/lib/mutations";

interface TweetProps {
  tweet: {
    id: string;
    content: string;
    imageUrl?: string | null;
    createdAt: Date;
    author: {
      id: string;
      name: string;
      username?: string | null;
      avatar?: string | null;
    };
    likes: Array<{ id: string; userId: string }>;
    retweets: Array<{ id: string; userId: string }>;
  };

  currentUserId?: string;
}

export default function Tweet({ tweet, currentUserId }: TweetProps) {
  const [showReplyComposer, setShowReplyComposer] = useState<boolean>(false);
  const isLiked = tweet.likes.some((like) => like.userId === currentUserId);
  const isRetweeted = tweet.retweets.some(
    (retweet) => retweet.userId === currentUserId,
  );

  const pathname = useLocation({ select: (location) => location.pathname });
  const router = useRouter();
  const toggleLike = useToggleReaction(tweet.id, "likes");
  const toggleRetweet = useToggleReaction(tweet.id, "retweets");
  const reply = useReplyToTweet(tweet.id);

  function openTweet() {
    router.navigate({ to: "/tweet/$id", params: { id: tweet.id } });
  }

  function openAuthorProfile(e: React.MouseEvent) {
    e.stopPropagation();
    if (!tweet.author.username) return;
    router.navigate({
      to: "/profile/$username",
      params: { username: tweet.author.username },
    });
  }

  function handleReply() {
    if (pathname === "/") {
      openTweet();
    } else {
      setShowReplyComposer((prev) => !prev);
    }
  }

  function handleCreateReply(content: string, imageUrl?: string) {
    reply.mutate(
      { content, imageUrl },
      { onSuccess: () => setShowReplyComposer(false) },
    );
  }

  return (
    <>
      <div
        onClick={openTweet}
        className="p-4 hover:bg-muted/50 cursor-pointer border-b border-border"
      >
        <div className="flex space-x-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src={tweet.author.avatar ?? undefined} />
            <AvatarFallback> {getInitials(tweet.author.name)} </AvatarFallback>
          </Avatar>

          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex items-center space-x-2">
              <button
                className="min-w-0 truncate font-semibold hover:underline cursor-pointer"
                onClick={openAuthorProfile}
              >
                {tweet.author.name}
              </button>
              <button
                className="min-w-0 shrink-[999] truncate text-muted-foreground hover:underline cursor-pointer"
                onClick={openAuthorProfile}
              >
                @{tweet.author.username}
              </button>
              <span className="text-muted-foreground">.</span>
              <span
                className="shrink-0 text-muted-foreground"
                suppressHydrationWarning
              >
                {formatTimeAgo(new Date(tweet.createdAt))}
              </span>
            </div>
            <p className="text-foreground whitespace-pre-wrap wrap-anywhere">
              {tweet.content}
            </p>

            {tweet.imageUrl && (
              <div className="mt-3">
                <CloudinaryImage
                  src={tweet.imageUrl}
                  alt="Tweet Image"
                  width={800}
                  height={600}
                  className="max-w-full max-h-96 rounded-lg object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
            )}

            <div className="-mx-2.5 flex items-center justify-between text-muted-foreground sm:mx-0 sm:justify-start sm:gap-6">
              <Button
                variant={"ghost"}
                onClick={handleReply}
                aria-label="Reply"
                className="flex items-center space-x-2 hover:text-primary"
              >
                <MessageCircle className="h-4 w-4" />
              </Button>
              <Button
                variant={"ghost"}
                className="flex items-center space-x-2 hover:text-green-500"
                aria-label={`Retweet, ${tweet.retweets.length}`}
                aria-pressed={isRetweeted}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleRetweet.mutate(!isRetweeted);
                }}
              >
                <Repeat2
                  className={`h-4 w-4 ${isRetweeted ? "text-green-500" : ""}`}
                />
                <span>{tweet.retweets.length}</span>
              </Button>
              <Button
                variant={"ghost"}
                className="flex items-center space-x-2 hover:text-red-500"
                aria-label={`Like, ${tweet.likes.length}`}
                aria-pressed={isLiked}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleLike.mutate(!isLiked);
                }}
              >
                <Heart
                  className={`h-4 w-4 ${
                    isLiked ? "text-red-500 fill-red-500" : ""
                  }`}
                />{" "}
                <span>{tweet.likes.length}</span>
              </Button>
              <Button
                variant={"ghost"}
                aria-label="Share"
                className="flex items-center space-x-2 hover:text-primary"
              >
                <Share className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
      {/* Reply Composer */}
      {showReplyComposer && (
        <div className="border-b border-border sm:p-4">
          <TweetComposer
            placeholder="Tweet your reply..."
            onSubmit={handleCreateReply}
            onCancel={() => setShowReplyComposer(false)}
          />
        </div>
      )}
    </>
  );
}
