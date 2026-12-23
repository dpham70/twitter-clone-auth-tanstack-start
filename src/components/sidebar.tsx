import { authClient } from "@/lib/auth/auth-client";
import { Bell, Home, LogOut, MoreHorizontal, User } from "lucide-react";
import {
  Link,
  linkOptions,
  useLocation,
  useRouter,
} from "@tanstack/react-router";
import { Button } from "./ui/button";
import { NotificationBadge } from "./notifications/notification-badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { useEffect, useRef, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useCurrentUser } from "@/hooks/use-current-user";

function getProfileLink(username: string) {
  return username
    ? linkOptions({ to: "/profile/$username", params: { username } })
    : linkOptions({ to: "/" });
}

function getNavigation(username: string) {
  return [
    { name: "Home", link: linkOptions({ to: "/" }), icon: Home },
    {
      name: "Notifications",
      link: linkOptions({ to: "/notifications" }),
      icon: Bell,
    },
    { name: "Profile", link: getProfileLink(username), icon: User },
  ];
}

export function Sidebar() {
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);

  const pathname = useLocation({ select: (location) => location.pathname });
  const router = useRouter();
  const queryClient = useQueryClient();
  const user = useCurrentUser();
  const username = user?.username ?? "";
  const navigation = getNavigation(username);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  async function handleSignOut() {
    const { error } = await authClient.signOut();
    if (error) {
      toast.error("Failed to log out");
      return;
    }
    await router.navigate({ to: "/sign-in" });
    // The next account in this tab must not see this one's cached data.
    queryClient.clear();
  }

  return (
    <div className="flex flex-col h-screen w-64 border-r border-border bg-background">
      <div className="p-4">
        <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
          <span className="text-primary-foreground font-bold text-lg">𝕏</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-1">
        {navigation.map((item, key) => {
          const isActive =
            item.name === "Profile"
              ? pathname.startsWith("/profile")
              : pathname === item.link.to;
          const Icon = item.icon;
          return (
            <Link key={key} {...item.link} className="cursor-pointer">
              <Button
                variant={isActive ? "default" : "ghost"}
                className={`w-full justify-start h-12 px-4`}
              >
                {item.name === "Notifications" ? (
                  <NotificationBadge />
                ) : (
                  <Icon className="mr-4 h-5 w-5" />
                )}

                <span className="text-lg ml-4">{item.name}</span>
              </Button>
            </Link>
          );
        })}
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center space-x-3 p-3 rounded-full hover:bg-muted">
          <Link
            {...getProfileLink(username)}
            className="flex items-center space-x-3 flex-1 min-w-0"
          >
            <Avatar className="h-10 w-10">
              <AvatarImage src={user?.avatar ?? ""} />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>

            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">
                {user?.name}
              </p>
              <p className="text-sm text-muted-foreground truncate">
                @{username}
              </p>
            </div>
          </Link>

          <div className="relative" ref={dropdownRef}>
            <Button
              variant={"ghost"}
              className="p-1 rounded-full hover:bg-muted/50 transition-colors"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            >
              <MoreHorizontal className="h-5 w-5 text-muted-foreground" />
            </Button>

            {isDropdownOpen && (
              <div className="absolute bottom-full left-0 mb-2 w-48 bg-background border border-border rounded-lg shadow-lg z-50">
                <Button
                  onClick={handleSignOut}
                  variant={"ghost"}
                  className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-muted/50 flex items-center space-x-2"
                >
                  <LogOut />
                  <span>Log Out</span>
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
