import { Controller, Get, Post, Put, Delete, Param, Body, Query, HttpCode, NotFoundException, BadRequestException } from "@nestjs/common";
import { TasksService, CreateTaskDto, TaskFilters } from "./tasks.service";

@Controller("api/tasks")
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  findAll(@Query() filters: TaskFilters) {
    return this.tasksService.findAll(filters);
  }

  @Get(":id")
  async findOne(@Param("id") id: string) {
    const task = await this.tasksService.findOne(Number(id));
    if (!task) throw new NotFoundException("Task not found");
    return task;
  }

  @Post()
  create(@Body() dto: CreateTaskDto) {
    if (!dto.title) throw new BadRequestException("Title is required");
    return this.tasksService.create(dto);
  }

  @Put(":id")
  async update(@Param("id") id: string, @Body() dto: Partial<CreateTaskDto>) {
    const task = await this.tasksService.update(Number(id), dto);
    if (!task) throw new NotFoundException("Task not found");
    return task;
  }

  @Delete(":id")
  @HttpCode(204)
  async remove(@Param("id") id: string) {
    const task = await this.tasksService.remove(Number(id));
    if (!task) throw new NotFoundException("Task not found");
  }
}
