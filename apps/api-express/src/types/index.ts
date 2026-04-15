export interface User {
  id: number;
  name: string;
  email: string;
  role: "admin" | "member" | "viewer";
  created_at: string;
  updated_at: string;
}

export interface Project {
  id: number;
  name: string;
  description: string | null;
  owner_id: number | null;
  status: "active" | "archived" | "completed";
  created_at: string;
  updated_at: string;
}

export interface Task {
  id: number;
  title: string;
  description: string | null;
  status: "todo" | "in_progress" | "done";
  priority: "low" | "medium" | "high" | "urgent";
  project_id: number | null;
  assignee_id: number | null;
  due_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface CreateTaskDto {
  title: string;
  description?: string;
  status?: Task["status"];
  priority?: Task["priority"];
  project_id?: number;
  assignee_id?: number;
  due_date?: string;
}

export interface UpdateTaskDto extends Partial<CreateTaskDto> {}

export interface CreateUserDto {
  name: string;
  email: string;
  role?: User["role"];
}

export interface UpdateUserDto extends Partial<CreateUserDto> {}

export interface CreateProjectDto {
  name: string;
  description?: string;
  owner_id?: number;
}

export interface UpdateProjectDto extends Partial<CreateProjectDto> {
  status?: Project["status"];
}

export interface TaskFilters {
  status?: string;
  priority?: string;
  assignee_id?: string;
  project_id?: string;
}
