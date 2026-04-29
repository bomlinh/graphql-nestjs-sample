import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module.js";
async function bootstrap() {
    const app = await NestFactory.create(AppModule);
    const port = Number(process.env.PORT ?? 4000);
    await app.listen(port);
    // eslint-disable-next-line no-console
    console.log(`Server running on http://localhost:${port}/graphql`);
}
bootstrap().catch((e) => {
    // eslint-disable-next-line no-console
    console.error(e);
    process.exit(1);
});
