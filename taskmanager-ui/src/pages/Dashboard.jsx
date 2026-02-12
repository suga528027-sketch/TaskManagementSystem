import { useEffect, useState } from "react";
import Analytics from "./Analytics";
import api from "../services/api";
import "./Dashboard.css";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("LOW");
  const [showAnalytics, setShowAnalytics] = useState(false);

  // 🔹 Load tasks from backend
  useEffect(() => {
    api.get("/api/tasks")
      .then(res => {
        // Convert String[] → Object[]
        const formatted = res.data.map((t, i) => ({
          id: i,
          name: t,
          priority: "LOW",
          completed: false
        }));
        setTasks(formatted);
      })
      .catch(err => console.error(err));
  }, []);

  // 🔹 Add Task
  const addTask = () => {
    if (!title.trim()) return;

    api.post("/api/tasks", title, {
      headers: { "Content-Type": "text/plain" }
    }).then(res => {
      const newTasks = res.data.map((t, i) => ({
        id: i,
        name: t,
        priority,
        completed: false
      }));
      setTasks(newTasks);
      setTitle("");
      setPriority("LOW");
    });
  };

  // 🔹 Toggle Complete (frontend only)
  const toggleTask = (id) => {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  };

  // 🔹 Delete task
  const deleteTask = (id) => {
    api.delete(`/api/tasks/${id}`)
      .then(res => {
        const updated = res.data.map((t, i) => ({
          id: i,
          name: t,
          priority: "LOW",
          completed: false
        }));
        setTasks(updated);
      });
  };

  const pending = tasks.filter(t => !t.completed);
  const completed = tasks.filter(t => t.completed);

  return (
    <div className="dashboard">
      <div className="top-bar">
        <h2>📝 Task Manager</h2>
        <button className="analytics-btn"
          onClick={() => setShowAnalytics(!showAnalytics)}>
          {showAnalytics ? "Back to Tasks" : "View Analytics"}
        </button>
      </div>

      {showAnalytics ? (
        <Analytics tasks={tasks} />
      ) : (
        <>
          <div className="task-input">
            <input
              placeholder="Enter task"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <select value={priority}
              onChange={(e) => setPriority(e.target.value)}>
              <option value="HIGH">High</option>
              <option value="MEDIUM">Medium</option>
              <option value="LOW">Low</option>
            </select>
            <button onClick={addTask}>Add</button>
          </div>

          <div className="section">
            <h3>⏳ Pending</h3>
            {pending.map(t => (
              <div key={t.id} className={`task-card ${t.priority}`}>
                <span>{t.name}</span>
                <div>
                  <button onClick={() => toggleTask(t.id)}>✔</button>
                  <button onClick={() => deleteTask(t.id)}>🗑</button>
                </div>
              </div>
            ))}
          </div>

          <div className="section">
            <h3>✅ Completed</h3>
            {completed.map(t => (
              <div key={t.id} className={`task-card completed`}>
                <span>{t.name}</span>
                <button onClick={() => toggleTask(t.id)}>↩</button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Dashboard;
