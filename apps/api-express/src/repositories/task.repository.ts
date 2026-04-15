import { query, queryOne } from "../db";
import { Task, CreateTaskDto, UpdateTaskDto, TaskFilters } from "../types";

/**
 * Data access layer for tasks.
 * Keeps SQL isolated from route handlers (Single Responsibility).
 */
export class TaskRepository {
  async findAll(filters: TaskFilters = {}): Promise<Task[]> {
    const conditions: string[] = [];
    const params: unknown[] = [];

    if (filters.status) {
      params.push(filters.status);
      conditions.push(`status = $${params.length}`);
    }
    if (filters.priority) {
      params.push(filters.priority);
      conditions.push(`priority = $${params.length}`);
    }
    if (filters.assignee_id) {
      params.push(Number(filters.assignee_id));
      conditions.push(`assignee_id = $${params.length}`);
    }
    if (filters.project_id) {
      params.push(Number(filters.project_id));
      conditions.push(`project_id = $${params.length}`);
    }

    const where = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
    return query<Task>(`SELECT * FROM tasks ${where} ORDER BY created_at DESC`, params);
  }

  async findById(id: number): Promise<Task | null> {
    return queryOne<Task>("SELECT * FROM tasks WHERE id = $1", [id]);
  }

  async create(dto: CreateTaskDto): Promise<Task> {
    const row = await queryOne<Task>(
      `INSERT INTO tasks (title, description, status, priority, project_id, assignee_id, due_date)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [
        dto.title,
        dto.description ?? null,
        dto.status ?? "todo",
        dto.priority ?? "medium",
        dto.project_id ?? null,
        dto.assignee_id ?? null,
        dto.due_date ?? null,
      ]
    );
    return row!;
  }

  async update(id: number, dto: UpdateTaskDto): Promise<Task | null> {
    return queryOne<Task>(
      `UPDATE tasks
       SET title = COALESCE($1, title),
           description = COALESCE($2, description),
           status = COALESCE($3, status),
           priority = COALESCE($4, priority),
           project_id = COALESCE($5, project_id),
           assignee_id = COALESCE($6, assignee_id),
           due_date = COALESCE($7, due_date),
           updated_at = NOW()
       WHERE id = $8
       RETURNING *`,
      [dto.title, dto.description, dto.status, dto.priority, dto.project_id, dto.assignee_id, dto.due_date, id]
    );
  }

  async delete(id: number): Promise<Task | null> {
    return queryOne<Task>("DELETE FROM tasks WHERE id = $1 RETURNING *", [id]);
  }
}
