import { query, queryOne } from "../db";
import { User, CreateUserDto, UpdateUserDto } from "../types";

export class UserRepository {
  async findAll(): Promise<User[]> {
    return query<User>("SELECT * FROM users ORDER BY created_at DESC");
  }

  async findById(id: number): Promise<User | null> {
    return queryOne<User>("SELECT * FROM users WHERE id = $1", [id]);
  }

  async create(dto: CreateUserDto): Promise<User> {
    const row = await queryOne<User>(
      "INSERT INTO users (name, email, role) VALUES ($1, $2, $3) RETURNING *",
      [dto.name, dto.email, dto.role ?? "member"]
    );
    return row!;
  }

  async update(id: number, dto: UpdateUserDto): Promise<User | null> {
    return queryOne<User>(
      `UPDATE users
       SET name = COALESCE($1, name),
           email = COALESCE($2, email),
           role = COALESCE($3, role),
           updated_at = NOW()
       WHERE id = $4
       RETURNING *`,
      [dto.name, dto.email, dto.role, id]
    );
  }

  async delete(id: number): Promise<User | null> {
    return queryOne<User>("DELETE FROM users WHERE id = $1 RETURNING *", [id]);
  }
}
