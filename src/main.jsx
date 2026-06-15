import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import axios from 'axios';
import './style.css';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

function App() {
  const [message, setMessage] = useState('Loading...');
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');

  const loadData = async () => {
    try {
      const [healthRes, tasksRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/health`),
        axios.get(`${API_BASE_URL}/tasks`),
      ]);
      setMessage(healthRes.data.message);
      setTasks(tasksRes.data.data);
      setError('');
    } catch (err) {
      setError('Backend API not reachable. Check VITE_API_BASE_URL and backend server.');
      setMessage('API Error');
    }
  };

  const addTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      const res = await axios.post(`${API_BASE_URL}/tasks`, { title });
      setTasks((prev) => [res.data.data, ...prev]);
      setTitle('');
      setError('');
    } catch (err) {
      setError('Unable to add task. Please check backend logs.');
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_BASE_URL}/tasks/${id}`);
      setTasks((prev) => prev.filter((task) => task.id !== id));
    } catch (err) {
      setError('Unable to delete task.');
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <main className="container">
      <section className="card">
        <h1>React + Node AWS EC2 Practice</h1>
        <p className="status">Backend Status: <strong>{message}</strong></p>
        {error && <p className="error">{error}</p>}

        <form onSubmit={addTask} className="form">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter task title"
          />
          <button type="submit">Add Task</button>
        </form>

        <div className="list">
          {tasks.length === 0 ? (
            <p>No tasks yet.</p>
          ) : (
            tasks.map((task) => (
              <div key={task.id} className="task">
                <span>{task.title}</span>
                <button onClick={() => deleteTask(task.id)}>Delete</button>
              </div>
            ))
          )}
        </div>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
