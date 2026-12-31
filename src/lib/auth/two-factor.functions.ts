import { createServerFn } from "@tanstack/react-start";
import { canSendEmail } from "../email.server";
import { prisma } from "../prisma.server";
import { authMiddleware } from "./auth-middleware";

/** Whether sign-in codes can be emailed. Public: the user has no session yet. */
export const getCanEmailCodes = createServerFn({ method: "GET" }).handler(
  () => canSendEmail,
);

/** Whether the signed-in user has a password, which two-factor protects. */
export const getHasPassword = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const account = await prisma.account.findFirst({
      where: { userId: context.user.id, providerId: "credential" },
      select: { id: true },
    });
    return account !== null;
  });
