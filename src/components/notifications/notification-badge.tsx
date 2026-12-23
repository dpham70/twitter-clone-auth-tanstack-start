import { useQuery } from "@tanstack/react-query";
import { Bell } from "lucide-react";
import { unreadCountQuery } from "@/lib/queries";
import { Badge } from "../ui/badge";

export function NotificationBadge() {
  const { data: unreadCount = 0 } = useQuery(unreadCountQuery);

  return (
    <div className="relative">
      <Bell className="h-5 w-5" />
      {unreadCount > 0 && (
        <Badge
          variant="destructive"
          className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
        >
          {unreadCount > 99 ? "99+" : unreadCount}
        </Badge>
      )}
    </div>
  );
}
