import { Controller, Get, Post, Put, Delete, Param, Body, HttpCode, NotFoundException, BadRequestException } from "@nestjs/common";
import { UsersService, CreateUserDto } from "./users.service";

@Controller("api/users")
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @Get(":id")
  async findOne(@Param("id") id: string) {
    const user = await this.usersService.findOne(Number(id));
    if (!user) throw new NotFoundException("User not found");
    return user;
  }

  @Post()
  create(@Body() dto: CreateUserDto) {
    if (!dto.name || !dto.email) throw new BadRequestException("Name and email are required");
    return this.usersService.create(dto);
  }

  @Put(":id")
  async update(@Param("id") id: string, @Body() dto: Partial<CreateUserDto>) {
    const user = await this.usersService.update(Number(id), dto);
    if (!user) throw new NotFoundException("User not found");
    return user;
  }

  @Delete(":id")
  @HttpCode(204)
  async remove(@Param("id") id: string) {
    const user = await this.usersService.remove(Number(id));
    if (!user) throw new NotFoundException("User not found");
  }
}
