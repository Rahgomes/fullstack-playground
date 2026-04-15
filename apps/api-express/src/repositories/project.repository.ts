import { query, queryOne } from "../db";
import { Project, Task, CreateProjectDto, UpdateProjectDto } from "../types";

export class ProjectRepository {
  async findAll(): Promise<(Project & { owner_name: string | null })[]> {
    return query(
      `SELECT p.*, u.name AS owner_name
       FROM projects p
       LEFT JOIN users u ON p.owner_id = u.id
       ORDER BY p.created_at DESC`
    );
  }

  async findById(id: number): Promise<Project | null> {
    return queryOne<Project>("SELECT * FROM projects WHERE id = $1", [id]);
  }

  async findByIdWithTasks(id: number): Promise<{ project: Project; tasks: Task[] } | null> {
    const project = await this.findById(id);
    if (!project) return null;

    const tasks = await query<Task>(
      "SELECT * FROM tasks WHERE project_id = $1 ORDER BY priority DESC, created_at DESC",
      [id]
    );

    return { project, tasks };
  }

  async create(dto: CreateProjectDto): Promise<Project> {
    const row = await queryOne<Project>(
      "INSERT INTO projects (name, description, owner_id) VALUES ($1, $2, $3) RETURNING *",
      [dto.name, dto.description ?? null, dto.owner_id ?? null]
    );
    return row!;
  }

  async update(id: number, dto: UpdateProjectDto): Promise<Project | null> {
    return queryOne<Project>(
      `UPDATE projects
       SET name = COALESCE($1, name),
           description = COALESCE($2, description),
           owner_id = COALESCE($3, owner_id),
           status = COALESCE($4, status),
           updated_at = NOW()
       WHERE id = $5
       RETURNING *`,
      [dto.name, dto.description, dto.owner_id, dto.status, id]
    );
  }

  async delete(id: number): Promise<Project | null> {
    return queryOne<Project>("DELETE FROM projects WHERE id = $1 RETURNING *", [id]);
  }
}
