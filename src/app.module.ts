import { Module } from '@nestjs/common';
import { CrudModule } from './crud/crud.module';
import { PrismaService } from './prisma/prisma.service';

@Module({
  imports: [CrudModule],
  controllers: [],
  providers: [PrismaService],
})
export class AppModule {}
