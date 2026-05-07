import { Controller, Get, Param, Post, Body, Put, Delete } from '@nestjs/common';
import { UsersService } from './users.service';
import { User as UserModel } from '../generated/prisma/client';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  async findAll(): Promise<UserModel[]> {
    return this.usersService.findAll({});
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<UserModel | null> {
    return this.usersService.findOne({ id });
  }

  @Post()
  async create(
    @Body()
    userData: {
      email: string;
      name?: string;
      age?: number;
      telephone?: string;
    },
  ): Promise<UserModel> {
    return this.usersService.create(userData);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body()
    userData: {
      email?: string;
      name?: string;
      age?: number;
      telephone?: string;
    },
  ): Promise<UserModel> {
    return this.usersService.update({ where: { id }, data: userData });
  }

  @Delete(':id')
  async remove(@Param('id') id: string): Promise<UserModel> {
    return this.usersService.remove({ id });
  }
}
