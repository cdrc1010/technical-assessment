import { useState } from "react";
import Button from "../../../components/ui/Button";
import TextInput from "../../../components/ui/TextInput";
import type { Task } from "../TaskManagement";

type TaskItemProps = {
  task: Task;
  onUpdate: (task: Task) => void;
  onDelete: (id: string) => void;
};

const TaskItem: React.FC<TaskItemProps> = ({ task, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [draftTitle, setDraftTitle] = useState<string>(task.title);

  const toggleStatus = (): void => {
    onUpdate({
      ...task,
      status: task.status === "open" ? "completed" : "open",
    });
  };

  const saveEdit = (): void => {
    onUpdate({ ...task, title: draftTitle });
    setIsEditing(false);
  };

  return (
    <li style={{ display: "flex", alignItems: "center", marginBottom: "8px" }}>
      <input
        type="checkbox"
        checked={task.status === "completed"}
        onChange={toggleStatus}
      />

      {isEditing ? (
        <TextInput
          value={draftTitle}
          onValueChange={setDraftTitle}
          style={{
            width: "60%",
            height: "100%",
            margin: "9px 12px 0 12px",
          }}
        />
      ) : (
        <span style={{ marginLeft: "8px", flex: 1 }}>{task.title}</span>
      )}

      {isEditing ? (
        <Button
          label="Save"
          onClick={saveEdit}
          style={{ marginRight: "10px", width: "20%" }}
        />
      ) : (
        <Button
          label="Edit"
          onClick={() => setIsEditing(true)}
          style={{ marginRight: "10px", width: "20%" }}
        />
      )}

      <Button
        label="Delete"
        onClick={() => onDelete(task.id)}
        style={{ marginRight: "10px", width: "20%" }}
      />
    </li>
  );
};

export default TaskItem;
