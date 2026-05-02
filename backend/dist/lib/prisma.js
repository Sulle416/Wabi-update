import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "@/backend/prisma/generated/prisma/client";
const prismaClientSingleton = () => {
    const connectionString = process.env.DATABASE_URL;
    console.log('connectionString >> ', connectionString);
    return new PrismaClient({
        adapter: new PrismaMariaDb(connectionString),
        log: ["error"],
    });
};
export const prisma = globalThis.prismaGlobal ?? prismaClientSingleton();
// Preserve the instance across hot reloads in development
if (process.env.NODE_ENV !== "production") {
    globalThis.prismaGlobal = prisma;
}
// Graceful shutdown
if (typeof window === "undefined") {
    process.on("beforeExit", async () => {
        await prisma.$disconnect();
        console.info("Prisma client disconnected");
    });
}
