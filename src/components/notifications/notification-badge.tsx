import { useQuery } from "@tanstack/react-query";
import { Bell } from "lucide-react";
import { unreadCountQuery } from "@/lib/queries";
import { cn } from "@/lib/utils";
import { Badge } from "../ui/badge";

export function NotificationBadge({ className }: { className?: string }) {
  const { data: unreadCount = 0 } = useQuery(unreadCountQuery);

  return (
    <div className="relative">
      <Bell className={cn("size-5", className)} />
      {unreadCount > 0 && (
        <Badge
          variant="destructive"
          className="absolute -top-2 left-1/2 h-5 min-w-5 rounded-full px-1 flex items-center justify-center text-xs"
        >
          {unreadCount > 99 ? "99+" : unreadCount}
        </Badge>
      )}
    </div>
  );
}
