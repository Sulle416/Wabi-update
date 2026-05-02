import { createAuthEndpoint, createAuthMiddleware, getSessionFromCtx, sessionMiddleware, } from "better-auth/api";
export const wabiPlugin = () => {
    return {
        id: "wabi",
        schema: {
            Role: {
                modelName: "role",
                fields: {
                    name: {
                        type: "string",
                        required: true,
                    },
                    permission: {
                        type: "string",
                        required: true,
                    },
                },
            },
        },
        // onRequest(request, ctx) {
        //   // do something
        // },
        // onResponse(response, ctx) {
        //   // do something
        // },
        middlewares: [
            {
                path: "/hi",
                middleware: createAuthMiddleware(async (ctx) => {
                    // do something
                    const session = await getSessionFromCtx(ctx);
                }),
            },
        ],
        // hooks: {
        //   before: [
        //     {
        //       matcher(context) {},
        //       handler(inputContext) {
        //         // do something
        //       },
        //     },
        //   ],
        //   after: [
        //     {
        //       matcher(context) {},
        //       handler(inputContext) {
        //         // do something
        //       },
        //     },
        //   ],
        // },
        endpoints: {
            getHelloWorld: createAuthEndpoint("/wabi/hi", { method: "GET", use: [sessionMiddleware] }, async (ctx) => {
                const session = ctx.context.session;
                return ctx.json({ message: "Hello World" });
            }),
        },
    };
};
