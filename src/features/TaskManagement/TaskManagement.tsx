import React, { useEffect, useState } from "react";
import Button from "../../components/ui/Button";
import TextInput from "../../components/ui/TextInput";
import { TaskStorage } from "./utils/LocalTaskStorage";
import TaskList from "./components/TaskList";
import { useMapTodoTask } from "./hooks/useMapTodoTask";
import styles from "./TaskManagement.module.css";

export type TaskStatus = "open" | "completed";

export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
}

export interface ApiTodo {
  id: number;
  todo: string;
  completed: boolean;
}

interface ApiResult {
  limit: number;
  skip: number;
  todos: ApiTodo[];
  total: number;
}

const TaskManagement: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTitle, setNewTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const mapApiTodoToTask = useMapTodoTask();

  useEffect(() => {
    const localTasks = TaskStorage.load();

    if (localTasks) {
      setTasks(localTasks);
      setLoading(false);
      return;
    }

    fetch("https://dummyjson.com/todos?limit=5")
      .then((res) => res.json())
      .then((data: ApiResult) => {
        const seededTasks = data.todos.map(mapApiTodoToTask);
        TaskStorage.save(seededTasks);
        setTasks(seededTasks);
      })
      .finally(() => setLoading(false));
  }, []);

  const sync = (next: Task[]) => {
    setTasks(next);
    TaskStorage.save(next);
  };

  const addTask = () => {
    if (!newTitle.trim()) return;

    sync([
      ...tasks,
      {
        id: crypto.randomUUID(),
        title: newTitle,
        status: "open",
      },
    ]);

    setNewTitle("");
  };

  const updateTask = (updated: Task) => {
    sync(tasks.map((t) => (t.id === updated.id ? updated : t)));
  };

  const deleteTask = (id: string) => {
    sync(tasks.filter((t) => t.id !== id));
  };

  if (loading) return <p>Loading tasks...</p>;

  return (
    <div className={styles.container}>
      <h2 className={styles.header}>Tasks</h2>

      <div className={styles.inputRow}>
        <TextInput
          value={newTitle}
          onValueChange={setNewTitle}
          style={{
            marginRight: "20px",
            padding: "0px",
            height: "40px",
            width: "80%",
          }}
        />
        <Button
          label="Add"
          onClick={addTask}
          style={{ marginTop: "0", padding: "0", height: "40px", width: "20%" }}
        />
      </div>

      <TaskList tasks={tasks} onUpdate={updateTask} onDelete={deleteTask} />
    </div>
  );
};

export default TaskManagement;
