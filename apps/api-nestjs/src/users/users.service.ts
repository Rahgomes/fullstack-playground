import { Injectable } from "@nestjs/common";
import { DatabaseService } from "../database/database.service";

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  created_at: string;
  updated_at: string;
}

export interface CreateUserDto {
  name: string;
  email: string;
  role?: string;
}

@Injectable()
export class UsersService {
  constructor(private db: DatabaseService) {}

  async findAll(): Promise<User[]> {
    return this.db.query<User>("SELECT * FROM users ORDER BY created_at DESC");
  }

  async findOne(id: number): Promise<User | null> {
    const rows = await this.db.query<User>("SELECT * FROM users WHERE id = $1", [id]);
    return rows[0] || null;
  }

  async create(dto: CreateUserDto): Promise<User> {
    const rows = await this.db.query<User>(
      "INSERT INTO users (name, email, role) VALUES ($1, $2, $3) RETURNING *",
      [dto.name, dto.email, dto.role || "member"]
    );
    return rows[0];
  }

  async update(id: number, dto: Partial<CreateUserDto>): Promise<User | null> {
    const rows = await this.db.query<User>(
      `UPDATE users SET name = COALESCE($1, name), email = COALESCE($2, email),
       role = COALESCE($3, role), updated_at = NOW() WHERE id = $4 RETURNING *`,
      [dto.name, dto.email, dto.role, id]
    );
    return rows[0] || null;
  }

  async remove(id: number): Promise<User | null> {
    const rows = await this.db.query<User>("DELETE FROM users WHERE id = $1 RETURNING *", [id]);
    return rows[0] || null;
  }
}
