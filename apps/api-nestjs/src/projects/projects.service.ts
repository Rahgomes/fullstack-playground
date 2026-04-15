import { Injectable } from "@nestjs/common";
import { DatabaseService } from "../database/database.service";

export interface Project {
  id: number;
  name: string;
  description: string | null;
  owner_id: number | null;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface CreateProjectDto {
  name: string;
  description?: string;
  owner_id?: number;
  status?: string;
}

@Injectable()
export class ProjectsService {
  constructor(private db: DatabaseService) {}

  async findAll(): Promise<Project[]> {
    return this.db.query<Project>(
      `SELECT p.*, u.name as owner_name FROM projects p
       LEFT JOIN users u ON p.owner_id = u.id ORDER BY p.created_at DESC`
    );
  }

  async findOne(id: number): Promise<{ project: Project; tasks: unknown[] } | null> {
    const rows = await this.db.query<Project>("SELECT * FROM projects WHERE id = $1", [id]);
    if (!rows[0]) return null;
    const tasks = await this.db.query(
      "SELECT * FROM tasks WHERE project_id = $1 ORDER BY priority DESC, created_at DESC", [id]
    );
    return { project: rows[0], tasks };
  }

  async create(dto: CreateProjectDto): Promise<Project> {
    const rows = await this.db.query<Project>(
      "INSERT INTO projects (name, description, owner_id) VALUES ($1, $2, $3) RETURNING *",
      [dto.name, dto.description || null, dto.owner_id || null]
    );
    return rows[0];
  }

  async update(id: number, dto: Partial<CreateProjectDto>): Promise<Project | null> {
    const rows = await this.db.query<Project>(
      `UPDATE projects SET name = COALESCE($1, name), description = COALESCE($2, description),
       owner_id = COALESCE($3, owner_id), status = COALESCE($4, status), updated_at = NOW()
       WHERE id = $5 RETURNING *`,
      [dto.name, dto.description, dto.owner_id, dto.status, id]
    );
    return rows[0] || null;
  }

  async remove(id: number): Promise<Project | null> {
    const rows = await this.db.query<Project>("DELETE FROM projects WHERE id = $1 RETURNING *", [id]);
    return rows[0] || null;
  }
}
