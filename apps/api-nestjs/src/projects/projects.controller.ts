import { Controller, Get, Post, Put, Delete, Param, Body, HttpCode, NotFoundException, BadRequestException } from "@nestjs/common";
import { ProjectsService, CreateProjectDto } from "./projects.service";

@Controller("api/projects")
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Get()
  findAll() {
    return this.projectsService.findAll();
  }

  @Get(":id")
  async findOne(@Param("id") id: string) {
    const result = await this.projectsService.findOne(Number(id));
    if (!result) throw new NotFoundException("Project not found");
    return result;
  }

  @Post()
  create(@Body() dto: CreateProjectDto) {
    if (!dto.name) throw new BadRequestException("Name is required");
    return this.projectsService.create(dto);
  }

  @Put(":id")
  async update(@Param("id") id: string, @Body() dto: Partial<CreateProjectDto>) {
    const project = await this.projectsService.update(Number(id), dto);
    if (!project) throw new NotFoundException("Project not found");
    return project;
  }

  @Delete(":id")
  @HttpCode(204)
  async remove(@Param("id") id: string) {
    const project = await this.projectsService.remove(Number(id));
    if (!project) throw new NotFoundException("Project not found");
  }
}
