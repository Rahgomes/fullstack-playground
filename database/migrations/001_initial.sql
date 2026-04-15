-- =============================================
-- Fullstack Playground - Initial Schema
-- Domínio: Task Management (simples e útil pra CRUD)
-- =============================================

CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  role VARCHAR(20) DEFAULT 'member' CHECK (role IN ('admin', 'member', 'viewer')),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS projects (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  owner_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'archived', 'completed')),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS tasks (
  id SERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  status VARCHAR(20) DEFAULT 'todo' CHECK (status IN ('todo', 'in_progress', 'done')),
  priority VARCHAR(10) DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  project_id INTEGER REFERENCES projects(id) ON DELETE CASCADE,
  assignee_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  due_date DATE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Index para queries comuns
CREATE INDEX idx_tasks_status ON tasks(status);
CREATE INDEX idx_tasks_assignee ON tasks(assignee_id);
CREATE INDEX idx_tasks_project ON tasks(project_id);
CREATE INDEX idx_projects_owner ON projects(owner_id);

-- Seed data para ter algo pra trabalhar
INSERT INTO users (name, email, role) VALUES
  ('Ramon Gomes', 'ramon@example.com', 'admin'),
  ('Ana Silva', 'ana@example.com', 'member'),
  ('Carlos Santos', 'carlos@example.com', 'member'),
  ('Julia Lima', 'julia@example.com', 'viewer');

INSERT INTO projects (name, description, owner_id, status) VALUES
  ('Website Redesign', 'Complete redesign of the company website', 1, 'active'),
  ('API Migration', 'Migrate legacy API to Node.js', 1, 'active'),
  ('Mobile App', 'React Native mobile application', 2, 'active');

INSERT INTO tasks (title, description, status, priority, project_id, assignee_id, due_date) VALUES
  ('Setup project structure', 'Initialize Next.js with TypeScript', 'done', 'high', 1, 1, '2026-04-20'),
  ('Design homepage', 'Create Figma mockups for homepage', 'in_progress', 'high', 1, 2, '2026-04-22'),
  ('Implement auth', 'Add OAuth 2.0 authentication', 'todo', 'urgent', 2, 1, '2026-04-25'),
  ('Create user endpoints', 'CRUD endpoints for users', 'in_progress', 'medium', 2, 3, '2026-04-21'),
  ('Setup CI/CD', 'Configure Azure Pipelines', 'todo', 'medium', 2, 1, '2026-04-28'),
  ('Write unit tests', 'Test coverage for API routes', 'todo', 'low', 2, 3, NULL),
  ('App navigation', 'Implement bottom tab navigation', 'todo', 'high', 3, 2, '2026-04-30'),
  ('Push notifications', 'Setup Firebase Cloud Messaging', 'todo', 'low', 3, NULL, NULL);
