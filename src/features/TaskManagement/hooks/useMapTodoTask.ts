import { useCallback } from "react";
import type { ApiTodo, Task } from "../TaskManagement";

export const useMapTodoTask = () => {
  return useCallback(
    (todo: ApiTodo): Task => ({
      id: String(todo.id),
      title: todo.todo,
      status: todo.completed ? "completed" : "open",
    }),
    [],
  );
};
