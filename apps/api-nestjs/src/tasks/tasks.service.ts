import { Injectable } from "@nestjs/common";
import { DatabaseService } from "../database/database.service";

export interface Task {
  id: number;
  title: string;
  description: string | null;
  status: string;
  priority: string;
  project_id: number | null;
  assignee_id: number | null;
  due_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface CreateTaskDto {
  title: string;
  description?: string;
  status?: string;
  priority?: string;
  project_id?: number;
  assignee_id?: number;
  due_date?: string;
}

export interface TaskFilters {
  status?: string;
  priority?: string;
  assignee_id?: number;
  project_id?: number;
}

@Injectable()
export class TasksService {
  constructor(private db: DatabaseService) {}

  async findAll(filters: TaskFilters): Promise<Task[]> {
    let sql = "SELECT * FROM tasks WHERE 1=1";
    const params: unknown[] = [];

    if (filters.status) {
      params.push(filters.status);
      sql += ` AND status = $${params.length}`;
    }
    if (filters.priority) {
      params.push(filters.priority);
      sql += ` AND priority = $${params.length}`;
    }
    if (filters.assignee_id) {
      params.push(filters.assignee_id);
      sql += ` AND assignee_id = $${params.length}`;
    }
    if (filters.project_id) {
      params.push(filters.project_id);
      sql += ` AND project_id = $${params.length}`;
    }

    sql += " ORDER BY created_at DESC";
    return this.db.query<Task>(sql, params);
  }

  async findOne(id: number): Promise<Task | null> {
    const rows = await this.db.query<Task>("SELECT * FROM tasks WHERE id = $1", [id]);
    return rows[0] || null;
  }

  async create(dto: CreateTaskDto): Promise<Task> {
    const rows = await this.db.query<Task>(
      `INSERT INTO tasks (title, description, status, priority, project_id, assignee_id, due_date)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [dto.title, dto.description || null, dto.status || "todo", dto.priority || "medium", dto.project_id || null, dto.assignee_id || null, dto.due_date || null]
    );
    return rows[0];
  }

  async update(id: number, dto: Partial<CreateTaskDto>): Promise<Task | null> {
    const rows = await this.db.query<Task>(
      `UPDATE tasks SET title = COALESCE($1, title), description = COALESCE($2, description),
       status = COALESCE($3, status), priority = COALESCE($4, priority),
       project_id = COALESCE($5, project_id), assignee_id = COALESCE($6, assignee_id),
       due_date = COALESCE($7, due_date), updated_at = NOW()
       WHERE id = $8 RETURNING *`,
      [dto.title, dto.description, dto.status, dto.priority, dto.project_id, dto.assignee_id, dto.due_date, id]
    );
    return rows[0] || null;
  }

  async remove(id: number): Promise<Task | null> {
    const rows = await this.db.query<Task>("DELETE FROM tasks WHERE id = $1 RETURNING *", [id]);
    return rows[0] || null;
  }
}
