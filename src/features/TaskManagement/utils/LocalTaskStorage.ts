import type { Task } from "../TaskManagement";

const STORAGE_KEY = "local_tasks";

export const TaskStorage = {
  load(): Task[] | null {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw) as Task[];
    } catch {
      return null;
    }
  },

  save(tasks: Task[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  },
};
