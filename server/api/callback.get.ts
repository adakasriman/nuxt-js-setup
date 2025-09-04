import { WorkOS } from "@workos-inc/node";
import { serialize } from "cookie";

export default defineEventHandler(async (event) => {
  const query = getQuery(event);

  const workos = new WorkOS(process.env.WORKOS_API_KEY!, {
    clientId: process.env.WORKOS_CLIENT_ID!,
  });

  const { user, sealedSession } = await workos.userManagement.authenticateWithCode({
    code: query.code as string,
    clientId: process.env.WORKOS_CLIENT_ID!,
    session: {
      sealSession: true,
      cookiePassword: process.env.WORKOS_COOKIE_PASSWORD!,
    },
  });

  setHeader(
    event,
    "Set-Cookie",
    serialize("wos-session", sealedSession, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      sameSite: "lax",
    })
  );

  return sendRedirect(event, "/");
});
