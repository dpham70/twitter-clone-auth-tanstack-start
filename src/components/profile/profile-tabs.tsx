import {
  FileText,
  Heart,
  type LucideIcon,
  MessageSquare,
  Repeat2,
} from "lucide-react";
import type { ProfileTab } from "@/lib/queries";
import { Button } from "../ui/button";

interface ProfileTabsProps {
  activeTab: ProfileTab;
  onTabChange: (tab: ProfileTab) => void;
  tweetCount: number;
  replyCount: number;
  likeCount: number;
  retweetCount: number;
}

export default function ProfileTabs({
  activeTab,
  onTabChange,
  tweetCount,
  replyCount,
  likeCount,
  retweetCount,
}: ProfileTabsProps) {
  const tabs: Array<{
    id: ProfileTab;
    label: string;
    icon: LucideIcon;
    count: number;
  }> = [
    {
      id: "posts",
      label: "Posts",
      icon: FileText,
      count: tweetCount,
    },
    {
      id: "replies",
      label: "Replies",
      icon: MessageSquare,
      count: replyCount,
    },
    {
      id: "likes",
      label: "Likes",
      icon: Heart,
      count: likeCount,
    },
    {
      id: "retweets",
      label: "Retweets",
      icon: Repeat2,
      count: retweetCount,
    },
  ];

  return (
    <div className="border-b border-border">
      <div className="flex">
        {tabs.map((tab, key) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <Button
              variant="ghost"
              key={key}
              className={`h-auto min-w-0 flex-1 rounded-none border-b-2 px-1 py-2 sm:h-8 sm:px-2.5 sm:py-5 ${
                isActive
                  ? "border-b-4 border-black-400 text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
              onClick={() => onTabChange(tab.id)}
            >
              <div className="flex flex-col items-center sm:flex-row sm:gap-2">
                <Icon className="hidden size-4 sm:block" />
                <span className="font-medium">{tab.label}</span>
                <span className="text-sm text-muted-foreground">
                  {tab.count}
                </span>
              </div>
            </Button>
          );
        })}
      </div>
    </div>
  );
}
