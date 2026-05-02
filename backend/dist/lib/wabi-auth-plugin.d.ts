export declare const wabiPlugin: () => {
    id: "wabi";
    schema: {
        Role: {
            modelName: string;
            fields: {
                name: {
                    type: "string";
                    required: true;
                };
                permission: {
                    type: "string";
                    required: true;
                };
            };
        };
    };
    middlewares: {
        path: string;
        middleware: (inputContext: import("better-call").MiddlewareInputContext<import("better-call").MiddlewareOptions>) => Promise<void>;
    }[];
    endpoints: {
        getHelloWorld: import("better-call").StrictEndpoint<"/wabi/hi", {
            method: "GET";
            use: ((inputContext: import("better-call").MiddlewareInputContext<import("better-call").MiddlewareOptions>) => Promise<{
                session: {
                    session: Record<string, any> & {
                        id: string;
                        createdAt: Date;
                        updatedAt: Date;
                        userId: string;
                        expiresAt: Date;
                        token: string;
                        ipAddress?: string | null | undefined;
                        userAgent?: string | null | undefined;
                    };
                    user: Record<string, any> & {
                        id: string;
                        createdAt: Date;
                        updatedAt: Date;
                        email: string;
                        emailVerified: boolean;
                        name: string;
                        image?: string | null | undefined;
                    };
                };
            }>)[];
        }, {
            message: string;
        }>;
    };
};
