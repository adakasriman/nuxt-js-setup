import { WorkOS } from "@workos-inc/node";

export default defineEventHandler(async (event) => {
  const workos = new WorkOS(process.env.WORKOS_API_KEY!, {
    clientId: process.env.WORKOS_CLIENT_ID!,
  });

  const authorizationUrl = workos.userManagement.getAuthorizationUrl({
    provider: "authkit",
    clientId: process.env.WORKOS_CLIENT_ID!,
    redirectUri: "http://localhost:3000/api/callback",
  });

  return sendRedirect(event, authorizationUrl);
});
