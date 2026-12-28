import { Link } from "@tanstack/react-router";
import { MoreHorizontal } from "lucide-react";
import { useNavigation } from "@/hooks/use-navigation";
import { cn } from "@/lib/utils";
import { AccountMenu } from "./account-menu";
import { NotificationBadge } from "./notifications/notification-badge";

const itemClass =
  "flex min-h-14 min-w-0 flex-1 cursor-pointer flex-col items-center justify-center gap-1 text-xs text-muted-foreground outline-none active:bg-muted focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-ring";

/** Bottom bar that replaces the sidebar on phones. */
export function MobileNav() {
  const navigation = useNavigation();

  return (
    <nav
      aria-label="Main"
      className="flex shrink-0 border-t border-border bg-background pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      {navigation.map(({ name, link, icon: Icon, isActive }) => (
        <Link
          key={name}
          {...link}
          className={cn(itemClass, isActive && "font-semibold text-foreground")}
        >
          {name === "Notifications" ? (
            <NotificationBadge className="size-6" />
          ) : (
            <Icon className="size-6" />
          )}
          <span>{name}</span>
        </Link>
      ))}

      <AccountMenu>
        <button type="button" className={itemClass}>
          <MoreHorizontal className="size-6" />
          <span>More</span>
        </button>
      </AccountMenu>
    </nav>
  );
}
