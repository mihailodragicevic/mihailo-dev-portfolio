import { PrismaClient } from "@prisma/client";

// U dev modu Next.js hot-reload bi inače pravio novu konekciju pri svakoj
// izmeni i iscrpeo bazu. Zato čuvamo jednu instancu na globalnom objektu.
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
