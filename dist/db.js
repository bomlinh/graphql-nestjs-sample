import { PrismaClient } from "@prisma/client";
// Keep a single PrismaClient instance in dev to avoid exhausting connections
// when using watch/hot reload.
const globalForPrisma = globalThis;
export const prisma = globalForPrisma.prisma ??
    new PrismaClient({
        log: ["error", "warn"]
    });
if (process.env.NODE_ENV !== "production")
    globalForPrisma.prisma = prisma;
