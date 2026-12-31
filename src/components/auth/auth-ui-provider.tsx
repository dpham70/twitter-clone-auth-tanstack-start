import { twoFactorPlugin } from "@better-auth-ui/core/plugins/two-factor";
import { AuthProvider } from "@better-auth-ui/react";
import {
  MutationCache,
  QueryClient,
  useQueryClient,
} from "@tanstack/react-query";
import { useRouter } from "@tanstack/react-router";
import { type ReactNode, useState } from "react";
import { authClient } from "@/lib/auth/auth-client";
import { queryKeys } from "@/lib/queries";

const plugins = [
  twoFactorPlugin({
    // Email addresses aren't verified and email-only setup gives no backup
    // codes, so a mistyped address could lock someone out.
    enrollmentMethods: ["totp"],
    localization: {
      emailedCodeDescription: "Get a code by email to finish signing in",
      trustDevice: "Trust this device for 30 days",
    },
  }),
];

// Links resolve to /sign-in and /two-factor.
const basePaths = { auth: "" };

/** Only same-site paths: `redirectTo` comes from the URL, so it can't be trusted. */
function toLocalPath(to: string) {
  try {
    const url = new URL(to, window.location.origin);
    // A path like "//example.com" would be read as another site.
    if (
      url.origin === window.location.origin &&
      !url.pathname.startsWith("//")
    ) {
      return url.pathname + url.search + url.hash;
    }
  } catch {
    // Not a valid URL.
  }
  return "/";
}

/** Context for the Better Auth UI two-factor components. */
export function AuthUIProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const appQueryClient = useQueryClient();
  // The library's default cache outlives a sign-out, which could show one
  // account's status to the next.
  const [queryClient] = useState(
    () =>
      new QueryClient({
        mutationCache: new MutationCache({
          // Turning two-factor on or off changes the signed-in user.
          onSuccess: () =>
            appQueryClient.invalidateQueries({ queryKey: queryKeys.session }),
        }),
      }),
  );

  return (
    <AuthProvider
      queryClient={queryClient}
      authClient={authClient}
      basePaths={basePaths}
      plugins={plugins}
      redirectTo="/"
      navigate={({ to, replace }) => {
        // Drop anything cached for a previous account.
        appQueryClient.clear();
        void router.navigate({ href: toLocalPath(to), replace });
      }}
    >
      {children}
    </AuthProvider>
  );
}
