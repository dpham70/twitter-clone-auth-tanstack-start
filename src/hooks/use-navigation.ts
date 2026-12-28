import { linkOptions, useLocation } from "@tanstack/react-router";
import { Bell, Home, User } from "lucide-react";
import { useCurrentUser } from "./use-current-user";

export function getProfileLink(username: string) {
  return username
    ? linkOptions({ to: "/profile/$username", params: { username } })
    : linkOptions({ to: "/" });
}

/** The main destinations, shared by the sidebar and the mobile bottom bar. */
export function useNavigation() {
  const pathname = useLocation({ select: (location) => location.pathname });
  const user = useCurrentUser();

  return [
    {
      name: "Home",
      link: linkOptions({ to: "/" }),
      icon: Home,
      isActive: pathname === "/",
    },
    {
      name: "Notifications",
      link: linkOptions({ to: "/notifications" }),
      icon: Bell,
      isActive: pathname === "/notifications",
    },
    {
      name: "Profile",
      link: getProfileLink(user?.username ?? ""),
      icon: User,
      isActive: pathname.startsWith("/profile"),
    },
  ];
}
