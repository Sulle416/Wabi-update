import { createAuthClient } from "better-auth/react";
import {
  adminClient,
  magicLinkClient,
  multiSessionClient,
  organizationClient,
  phoneNumberClient,
  twoFactorClient,
  usernameClient,
} from "better-auth/client/plugins";

export const authClient = createAuthClient({
  plugins: [
    usernameClient(),
    phoneNumberClient(),
    twoFactorClient(),
    magicLinkClient(),
    multiSessionClient(),
    adminClient(),
    // organizationClient({
    //   dynamicAccessControl: {
    //     enabled: true,
    //   },
    // }),
  ],
});
