import { useRouteContext } from "@tanstack/react-router";

/** The signed-in user, loaded by the `_authed` layout route's `beforeLoad`. */
export function useCurrentUser() {
  return useRouteContext({
    from: "/_authed",
    select: (context) => context.user,
  });
}
