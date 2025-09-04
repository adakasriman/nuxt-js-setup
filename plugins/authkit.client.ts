import { defineNuxtPlugin } from "#app";
import { createClient } from "@workos-inc/authkit-js";

export default defineNuxtPlugin(async (nuxtApp) => {
  const authkit = await createClient(process.env.WORKOS_CLIENT_ID!);

  return {
    provide: {
      authkit,
    },
  };
});
