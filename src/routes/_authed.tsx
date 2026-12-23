import { createFileRoute, redirect } from "@tanstack/react-router";
import { sessionQuery } from "@/lib/queries";

/** Pathless layout: every route below it requires a session. */
export const Route = createFileRoute("/_authed")({
  beforeLoad: async ({ context: { queryClient } }) => {
    const user = await queryClient.query(sessionQuery);

    if (!user) {
      // Check again next time instead of remembering "signed out".
      queryClient.removeQueries({ queryKey: sessionQuery.queryKey });
      throw redirect({ to: "/sign-in" });
    }

    return { user };
  },
});
