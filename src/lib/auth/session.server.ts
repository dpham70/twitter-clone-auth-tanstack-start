import { getRequestHeaders } from "@tanstack/react-start/server";
import { auth } from "./auth.server";

export function getSession() {
  return auth.api.getSession({ headers: getRequestHeaders() });
}
