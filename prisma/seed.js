import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { ARTICLES } from "../src/articles.data.js";
const prisma = new PrismaClient();
async function main() {
    for (const a of ARTICLES) {
        await prisma.article.upsert({
            where: { id: a.id },
            update: {
                title: a.title,
                content: a.content,
                author: a.author ?? null,
                createdAt: new Date(a.createdAt)
            },
            create: {
                id: a.id,
                title: a.title,
                content: a.content,
                author: a.author ?? null,
                createdAt: new Date(a.createdAt)
            }
        });
    }
}
main()
    .then(async () => {
    await prisma.$disconnect();
})
    .catch(async (e) => {
    // eslint-disable-next-line no-console
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
});
