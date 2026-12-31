import { createFileRoute } from "@tanstack/react-router";
import { AuthUIProvider } from "@/components/auth/auth-ui-provider";
import { TwoFactorChallenge } from "@/components/auth/two-factor/two-factor-challenge";
import { getCanEmailCodes } from "@/lib/auth/two-factor.functions";
import { seo } from "@/lib/seo";

/** Second step of password sign-in. Public: there is no session until it passes. */
export const Route = createFileRoute("/two-factor")({
  loader: () => getCanEmailCodes(),
  head: () => ({
    meta: [
      ...seo({
        title: "Two-factor authentication",
        description: "Enter your code to finish signing in.",
      }),
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: TwoFactorPage,
});

function TwoFactorPage() {
  const canEmailCodes = Route.useLoaderData();

  return (
    <main className="min-h-dvh flex items-center justify-center bg-background p-4">
      <AuthUIProvider>
        <TwoFactorChallenge className="max-w-md" canEmailCodes={canEmailCodes} />
      </AuthUIProvider>
    </main>
  );
}
