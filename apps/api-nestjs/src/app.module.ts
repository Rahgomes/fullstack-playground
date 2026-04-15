import { Module } from "@nestjs/common";
import { DatabaseModule } from "./database/database.module";
import { TasksModule } from "./tasks/tasks.module";
import { UsersModule } from "./users/users.module";
import { ProjectsModule } from "./projects/projects.module";
import { HealthController } from "./health.controller";

@Module({
  imports: [DatabaseModule, TasksModule, UsersModule, ProjectsModule],
  controllers: [HealthController],
})
export class AppModule {}
