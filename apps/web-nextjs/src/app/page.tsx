"use client";

import { useEffect, useState } from "react";

const API_URL = "http://localhost:3001/api";

interface Task {
  id: number;
  title: string;
  description: string | null;
  status: string;
  priority: string;
  assignee_id: number | null;
  due_date: string | null;
}

const statusColors: Record<string, string> = {
  todo: "bg-gray-100 text-gray-700",
  in_progress: "bg-blue-100 text-blue-700",
  done: "bg-green-100 text-green-700",
};

const priorityColors: Record<string, string> = {
  low: "bg-gray-100 text-gray-600",
  medium: "bg-yellow-100 text-yellow-700",
  high: "bg-orange-100 text-orange-700",
  urgent: "bg-red-100 text-red-700",
};

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [filter, setFilter] = useState("");

  const fetchTasks = async () => {
    try {
      const url = filter ? `${API_URL}/tasks?status=${filter}` : `${API_URL}/tasks`;
      const res = await fetch(url);
      const data = await res.json();
      setTasks(data);
    } catch (err) {
      console.error("Failed to fetch tasks:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [filter]);

  const addTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    await fetch(`${API_URL}/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, priority: "medium" }),
    });

    setTitle("");
    fetchTasks();
  };

  const updateStatus = async (id: number, status: string) => {
    await fetch(`${API_URL}/tasks/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    fetchTasks();
  };

  const deleteTask = async (id: number) => {
    await fetch(`${API_URL}/tasks/${id}`, { method: "DELETE" });
    fetchTasks();
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Task Manager</h1>
        <p className="text-gray-500 mb-8">Next.js + Express + PostgreSQL</p>

        {/* Add Task Form */}
        <form onSubmit={addTask} className="flex gap-2 mb-6">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="New task title..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Add
          </button>
        </form>

        {/* Filters */}
        <div className="flex gap-2 mb-6">
          {["", "todo", "in_progress", "done"].map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-3 py-1 rounded-full text-sm transition ${
                filter === s
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-600 hover:bg-gray-300"
              }`}
            >
              {s || "All"}
            </button>
          ))}
        </div>

        {/* Task List */}
        {loading ? (
          <p className="text-gray-400 text-center py-12">Loading...</p>
        ) : tasks.length === 0 ? (
          <p className="text-gray-400 text-center py-12">No tasks found</p>
        ) : (
          <ul className="space-y-3">
            {tasks.map((task) => (
              <li
                key={task.id}
                className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex items-center justify-between"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-gray-900">{task.title}</span>
                    <span className={`px-2 py-0.5 rounded-full text-xs ${priorityColors[task.priority]}`}>
                      {task.priority}
                    </span>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-xs ${statusColors[task.status]}`}>
                    {task.status}
                  </span>
                </div>
                <div className="flex gap-2">
                  {task.status !== "done" && (
                    <button
                      onClick={() =>
                        updateStatus(task.id, task.status === "todo" ? "in_progress" : "done")
                      }
                      className="text-sm px-3 py-1 bg-green-50 text-green-700 rounded hover:bg-green-100 transition"
                    >
                      {task.status === "todo" ? "Start" : "Done"}
                    </button>
                  )}
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="text-sm px-3 py-1 bg-red-50 text-red-700 rounded hover:bg-red-100 transition"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
