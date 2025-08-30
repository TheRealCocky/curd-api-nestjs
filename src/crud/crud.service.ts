import { Injectable, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateDTO } from './dtos/create';
import { UpdateDTO } from './dtos/update';
import { Prisma } from '@prisma/client';

@Injectable()
export class CrudService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateDTO) {
    try {
      return await this.prisma.user.create({ data });
    } catch (error) {
      // @ts-ignore
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
          throw new ConflictException('Email já cadastrado');
        }
      }
      throw error;
    }
  }

  async findAll() {
    return this.prisma.user.findMany();
  }

  async findOne(id: number) {
    return this.prisma.user.findUnique({ where: { id } });
  }

  async update(id: number, data: UpdateDTO) {
    return this.prisma.user.update({ where: { id }, data });
  }

  async delete(id: number) {
    return this.prisma.user.delete({ where: { id } });
  }
}
