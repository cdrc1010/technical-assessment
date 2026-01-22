import { useState } from "react";
import LoginPage from "./features/LoginPage/LoginPage";
import TaskManagement from "./features/TaskManagement/TaskManagement";
import Button from "./components/ui/Button";
import styles from "./App.module.css";

function App() {
  const [activeTab, setActiveTab] = useState<"login" | "tasks">("login");

  return (
    <div className={styles.container}>
      <div className={styles.ctasContainer}>
        <Button
          label="Login"
          onClick={() => setActiveTab("login")}
          style={{
            background: activeTab === "login" ? "black" : "white",
            color: activeTab === "login" ? "#fff" : "#000",
          }}
        />
        <Button
          label="Tasks"
          onClick={() => setActiveTab("tasks")}
          style={{
            background: activeTab === "tasks" ? "black" : "white",
            color: activeTab === "tasks" ? "#fff" : "#000",
          }}
        />
      </div>

      <div>
        {activeTab === "login" && <LoginPage />}
        {activeTab === "tasks" && <TaskManagement />}
      </div>
    </div>
  );
}

export default App;
