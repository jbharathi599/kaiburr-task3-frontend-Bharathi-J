import React, { useState, useEffect } from "react";
import { Button, Input, Card, List, message, Popconfirm } from "antd";

interface Task {
  id: string;
  name: string;
  owner: string;
  command: string;
}

const BACKEND_URL = "http://localhost:30080/api/tasks";

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [owner, setOwner] = useState("");
  const [command, setCommand] = useState("");

  const fetchTasks = async () => {
    try {
      const res = await fetch(BACKEND_URL);
      if (!res.ok) throw new Error("Failed to fetch tasks");
      const data = await res.json();
      setTasks(data);
    } catch (err) {
      console.error(err);
      message.error("Failed to load tasks");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAdd = async () => {
    if (!id || !name || !owner || !command) {
      message.warning("Please fill all fields including ID!");
      return;
    }
    const newTask = { id, name, owner, command };

    try {
      const res = await fetch(BACKEND_URL, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newTask),
      });

      if (res.ok) {
        message.success("Task created!");
        setId("");
        setName("");
        setOwner("");
        setCommand("");
        fetchTasks();
      } else {
        message.error("Failed to create task");
      }
    } catch (err) {
      console.error(err);
      message.error("Server error");
    }
  };

  const handleDelete = async (id: string) => {
    if (!id) {
      message.warning("Cannot delete task with empty ID!");
      return;
    }
    try {
      const res = await fetch(`${BACKEND_URL}/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        message.success(`Task ${id} deleted!`);
        fetchTasks();
      } else {
        message.error("Delete failed");
      }
    } catch (err) {
      console.error(err);
      message.error("Server error");
    }
  };

  const handleRun = async (id: string) => {
    if (!id) {
      message.warning("Cannot run task with empty ID!");
      return;
    }
    try {
      const res = await fetch(`${BACKEND_URL}/${id}/executions`, {
        method: "PUT",
      });
      if (res.ok) {
        message.success("Task executed!");
        fetchTasks();
      } else {
        message.error("Execution failed");
      }
    } catch (err) {
      console.error(err);
      message.error("Server error");
    }
  };

  return (
    <div
      style={{
        padding: "2rem",
        backgroundColor: "#1f2937", // dark slate gray
        minHeight: "100vh",
        maxWidth: 900,
        margin: "0 auto",
        color: "#f9fafb", // light text
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: 40, color: "#14b8a6" }}>
        Kaiburr Task Manager
      </h1>

      <Card
        title="Create Task"
        style={{
          marginBottom: 40,
          width: "100%",
          maxWidth: 450,
          boxShadow: "0 4px 12px rgba(20, 184, 166, 0.3)", // teal shadow
          marginLeft: "auto",
          marginRight: "auto",
          backgroundColor: "#111827", // darker background for card
          color: "#f9fafb",
        }}
        headStyle={{ color: "#14b8a6" }}
      >
        <Input
          placeholder="Task ID"
          value={id}
          onChange={(e) => setId(e.target.value)}
          style={{ marginBottom: 12, backgroundColor: "#374151", color: "#f9fafb", borderColor: "#14b8a6" }}
          bordered={false}
        />
        <Input
          placeholder="Task Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ marginBottom: 12, backgroundColor: "#374151", color: "#f9fafb", borderColor: "#14b8a6" }}
          bordered={false}
        />
        <Input
          placeholder="Owner"
          value={owner}
          onChange={(e) => setOwner(e.target.value)}
          style={{ marginBottom: 12, backgroundColor: "#374151", color: "#f9fafb", borderColor: "#14b8a6" }}
          bordered={false}
        />
        <Input
          placeholder="Command"
          value={command}
          onChange={(e) => setCommand(e.target.value)}
          style={{ marginBottom: 12, backgroundColor: "#374151", color: "#f9fafb", borderColor: "#14b8a6" }}
          bordered={false}
        />
        <Button
          type="primary"
          block
          onClick={handleAdd}
          style={{ backgroundColor: "#14b8a6", borderColor: "#14b8a6" }}
        >
          Add Task
        </Button>
      </Card>

      <Card
        title="Task List"
        style={{
          width: "100%",
          maxWidth: 700,
          boxShadow: "0 4px 12px rgba(20, 184, 166, 0.3)",
          marginLeft: "auto",
          marginRight: "auto",
          backgroundColor: "#111827",
          color: "#f9fafb",
        }}
        headStyle={{ color: "#14b8a6" }}
      >
        <List
          bordered
          dataSource={tasks}
          renderItem={(t) => (
            <List.Item
              style={{ color: "#f9fafb" }}
              actions={[
                <Button
                  key="run"
                  type="primary"
                  disabled={!t.id}
                  onClick={() => handleRun(t.id)}
                  style={{ backgroundColor: "#14b8a6", borderColor: "#14b8a6" }}
                >
                  Run
                </Button>,
                <Popconfirm
                  key="delete-popconfirm"
                  title="Are you sure?"
                  onConfirm={() => handleDelete(t.id)}
                  okText="Yes"
                  cancelText="No"
                >
                  <Button key="delete" danger disabled={!t.id}>
                    Delete
                  </Button>
                </Popconfirm>,
              ]}
            >
              <b style={{ color: "#22d3ee" }}>{t.id || "(No ID)"}</b> — {t.name} — {t.command} (by {t.owner})
            </List.Item>
          )}
        />
      </Card>
    </div>
  );
};

export default App;
	