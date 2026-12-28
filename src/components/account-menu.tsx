import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "@tanstack/react-router";
import { LogOut } from "lucide-react";
import { DropdownMenu } from "radix-ui";
import type { ReactNode } from "react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth/auth-client";

/** Account actions, opened by `children`, which must be a single button. */
export function AccountMenu({ children }: { children: ReactNode }) {
  const router = useRouter();
  const queryClient = useQueryClient();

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
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>{children}</DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          side="top"
          align="end"
          sideOffset={8}
          collisionPadding={8}
          className="z-50 w-48 rounded-lg border border-border bg-background p-1 shadow-lg"
        >
          <DropdownMenu.Item
            onSelect={handleSignOut}
            className="flex min-h-11 cursor-pointer items-center gap-2 rounded-md px-3 text-sm font-medium text-red-600 outline-none data-highlighted:bg-muted"
          >
            <LogOut className="size-4" />
            Log Out
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
