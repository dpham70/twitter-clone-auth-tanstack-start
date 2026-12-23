import { createServerFn } from "@tanstack/react-start";
import { getSession } from "./session.server";

export const getSessionUser = createServerFn({ method: "GET" }).handler(
  async () => {
    const session = await getSession();
    return session?.user ?? null;
  },
);
