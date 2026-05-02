import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "@/backend/lib/prisma";
import { betterAuth } from "better-auth";
import { magicLink, multiSession, phoneNumber, twoFactor, username, } from "better-auth/plugins";
import { passkey } from "@better-auth/passkey";
import { wabiPlugin } from "./wabi-auth-plugin";
export const auth = betterAuth({
    appName: "Wabi",
    database: prismaAdapter(prisma, { provider: "mysql" }),
    emailAndPassword: {
        enabled: true,
    },
    socialProviders: {
        zoom: {
            clientId: process.env.ZOOM_CLIENT_ID || "",
            clientSecret: process.env.ZOOM_CLIENT_SECRET || "",
        },
    },
    user: {
        additionalFields: {
            chatId: {
                type: "number",
                required: false,
            },
            roleId: {
                type: "string",
                required: false,
                references: {
                    model: "role",
                    field: "id",
                },
            },
        },
    },
    account: {
        accountLinking: { trustedProviders: ["zoom"] },
    },
    plugins: [
        username(),
        phoneNumber(),
        twoFactor({ issuer: "Wabi" }),
        passkey(),
        magicLink({ sendMagicLink({ email, token, url }, ctx) { } }),
        multiSession(),
        wabiPlugin(),
    ],
    databaseHooks: {
        session: {
            create: {
                async before(session, context) {
                    return {
                        data: {
                            ...session,
                        },
                    };
                },
            },
        },
    },
});
