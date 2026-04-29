import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service.js";

@Injectable()
export class ArticlesService {
  constructor(private readonly prisma: PrismaService) {}

  list(limit = 20, offset = 0) {
    const take = Math.max(0, Math.min(limit, 100));
    const skip = Math.max(0, offset);
    return this.prisma.article.findMany({
      take,
      skip,
      orderBy: { createdAt: "desc" }
    });
  }

  getById(id: string) {
    return this.prisma.article.findUnique({ where: { id } });
  }
}

