import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { type ProfileTab, userTweetsQuery } from "@/lib/queries";
import Tweet from "../tweet";
import ProfileTabs from "./profile-tabs";

interface ProfileContentProps {
  username: string;
  tweetCount: number;
  replyCount: number;
  likeCount: number;
  retweetCount: number;
  currentUserId?: string;
}

export default function ProfileContent({
  username,
  tweetCount,
  replyCount,
  likeCount,
  retweetCount,
  currentUserId,
}: ProfileContentProps) {
  const [activeTab, setActiveTab] = useState<ProfileTab>("posts");
  const {
    data: tweets,
    isPending,
    isError,
  } = useQuery(userTweetsQuery(username, activeTab));

  return (
    <>
      <ProfileTabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
        tweetCount={tweetCount}
        replyCount={replyCount}
        likeCount={likeCount}
        retweetCount={retweetCount}
      />

      {/* Tweet Feed */}
      <div className="divide-y divide-border">
        {isPending ? (
          <div className="p-8 text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          </div>
        ) : isError ? (
          <div className="p-8 text-center text-muted-foreground">
            <p>Error loading tweets.</p>
          </div>
        ) : tweets.length > 0 ? (
          tweets.map((tweet) => (
            <Tweet key={tweet.id} tweet={tweet} currentUserId={currentUserId} />
          ))
        ) : (
          <div className="p-8 text-center text-muted-foreground">
            <p>
              {activeTab === "posts" && "No posts yet."}
              {activeTab === "replies" && "No replies yet."}
              {activeTab === "likes" && "No likes yet."}
              {activeTab === "retweets" && "No retweets yet."}
            </p>
          </div>
        )}
      </div>
    </>
  );
}
