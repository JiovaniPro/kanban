import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../global/prisma/prisma.service';
import type { UsersRepository } from './users.repository';

// lecture des utilisateurs en base, avec Prisma
@Injectable()
export class PrismaUsersRepository implements UsersRepository {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.user.findMany({ orderBy: { name: 'asc' } });
  }

  findById(id: number) {
    return this.prisma.user.findUnique({ where: { id } });
  }
}
