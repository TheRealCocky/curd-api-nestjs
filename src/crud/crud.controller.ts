import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { CrudService } from './crud.service';
import type { CreateDTO } from './dtos/create';
import type { UpdateDTO } from './dtos/update';

@Controller('api/curd')
export class CrudController {
  constructor(private readonly crudService: CrudService) {}

  @Post('/create')
  async create(@Body() body: CreateDTO) {
    return this.crudService.create(body);
  }

  @Get('read')
  async findAll() {
    return this.crudService.findAll();
  }

  @Get('read/:id')
  async findOne(@Param('id') id: string) {
    return this.crudService.findOne(Number(id));
  }

  @Put('update/:id')
  async update(@Param('id') id: string, @Body() body: UpdateDTO) {
    return this.crudService.update(Number(id), body);
  }

  @Delete('delete/:id')
  async delete(@Param('id') id: string) {
    return this.crudService.delete(Number(id));
  }
}
