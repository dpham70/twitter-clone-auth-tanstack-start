import { Link } from "@tanstack/react-router";
import { MoreHorizontal } from "lucide-react";
import { useCurrentUser } from "@/hooks/use-current-user";
import { getProfileLink, useNavigation } from "@/hooks/use-navigation";
import { AccountMenu } from "./account-menu";
import { NotificationBadge } from "./notifications/notification-badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";

/** Icon rail on tablets, full sidebar on desktops, hidden on phones. */
export function Sidebar() {
  const user = useCurrentUser();
  const username = user?.username ?? "";
  const navigation = useNavigation();

  return (
    <div className="hidden h-full w-20 shrink-0 flex-col border-r border-border bg-background md:flex lg:w-64">
      <div className="flex justify-center p-4 lg:justify-start">
        <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
          <span className="text-primary-foreground font-bold text-lg">𝕏</span>
        </div>
      </div>

      {/* Navigation */}
      <nav aria-label="Main" className="flex-1 px-4 space-y-1">
        {navigation.map(({ name, link, icon: Icon, isActive }) => (
          <Button
            key={name}
            asChild
            variant={isActive ? "default" : "ghost"}
            className="h-12 w-full gap-5 px-0 lg:justify-start lg:px-4"
          >
            <Link {...link} title={name}>
              {name === "Notifications" ? (
                <NotificationBadge className="size-5" />
              ) : (
                <Icon className="size-5" />
              )}
              <span className="sr-only text-lg lg:not-sr-only">{name}</span>
            </Link>
          </Button>
        ))}
      </nav>

      {/* User Profile */}
      <div className="border-t border-border p-4">
        <div className="flex flex-col items-center gap-2 lg:flex-row lg:gap-3 lg:rounded-full lg:p-3 lg:hover:bg-muted">
          <Link
            {...getProfileLink(username)}
            className="flex min-w-0 items-center gap-3 lg:flex-1"
          >
            <Avatar className="h-10 w-10">
              <AvatarImage src={user?.avatar ?? ""} />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>

            <div className="sr-only min-w-0 lg:not-sr-only lg:flex-1">
              <p className="text-sm font-medium text-foreground truncate">
                {user?.name}
              </p>
              <p className="text-sm text-muted-foreground truncate">
                @{username}
              </p>
            </div>
          </Link>

          <AccountMenu>
            <Button
              variant="ghost"
              aria-label="Account menu"
              className="rounded-full p-1 text-muted-foreground"
            >
              <MoreHorizontal className="size-5" />
            </Button>
          </AccountMenu>
        </div>
      </div>
    </div>
  );
}
