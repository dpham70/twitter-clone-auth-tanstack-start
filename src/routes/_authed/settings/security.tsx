import { createFileRoute } from "@tanstack/react-router";
import { AuthUIProvider } from "@/components/auth/auth-ui-provider";
import { TwoFactorSettings } from "@/components/auth/two-factor/two-factor-settings";
import MainLayout from "@/components/main-layout";
import { PageLoading } from "@/components/route-status";
import { getHasPassword } from "@/lib/auth/two-factor.functions";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/_authed/settings/security")({
  loader: () => getHasPassword(),
  head: () => ({
    meta: [
      ...seo({
        title: "Security",
        description: "Manage two-factor authentication for your account.",
      }),
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  pendingComponent: PageLoading,
  component: SecurityPage,
});

function SecurityPage() {
  const hasPassword = Route.useLoaderData();

  return (
    <MainLayout>
      <div className="sticky top-0 bg-background/80 backdrop-blur-sm border-b border-border p-4 z-10">
        <h1 className="text-xl font-bold">Security</h1>
      </div>
      <div className="p-4">
        {hasPassword ? (
          <div className="space-y-4">
            <AuthUIProvider>
              <TwoFactorSettings />
            </AuthUIProvider>
            <p className="text-sm text-muted-foreground">
              The second step applies when you sign in with your password.
              Signing in with Google skips it.
            </p>
          </div>
        ) : (
          <section className="space-y-2">
            <h2 className="text-sm font-semibold">Two-Factor Authentication</h2>
            <p className="text-sm text-muted-foreground">
              You sign in with Google, so there is no password here to protect.
              To add a second step, turn on 2-Step Verification in your Google
              account.
            </p>
          </section>
        )}
      </div>
    </MainLayout>
  );
}
