
import { useEffect, useMemo, useState } from "react";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask
} from "./services/api";
import {
  Plus,
  Search,
  Trash2,
  Edit3,
  CheckCircle2,
  Clock,
  ListTodo,
  X,
  AlertCircle
} from "lucide-react";
import "./App.css";

const emptyForm = {
  title: "",
  description: "",
  priority: "Medium",
  status: "Pending"
};

function App() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadTasks = async () => {
    try {
      setError("");
      const response = await getTasks();
      setTasks(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load tasks.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const stats = useMemo(() => ({
    total: tasks.length,
    pending: tasks.filter(t => t.status === "Pending").length,
    progress: tasks.filter(t => t.status === "In Progress").length,
    completed: tasks.filter(t => t.status === "Completed").length
  }), [tasks]);

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      const matchesSearch =
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        task.description.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || task.status === statusFilter;

      const matchesPriority =
        priorityFilter === "All" || task.priority === priorityFilter;

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [tasks, search, statusFilter, priorityFilter]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim()) {
      setError("Please enter a task title.");
      return;
    }

    try {
      setError("");

      if (editingId) {
        await updateTask(editingId, form);
      } else {
        await createTask(form);
      }

      setForm(emptyForm);
      setEditingId(null);
      setShowForm(false);
      await loadTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save task.");
    }
  };

  const handleEdit = (task) => {
    setForm({
      title: task.title,
      description: task.description || "",
      priority: task.priority,
      status: task.status
    });
    setEditingId(task._id);
    setShowForm(true);
    setError("");
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      setError("");
      await deleteTask(id);
      await loadTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete task.");
    }
  };

  const changeStatus = async (task, status) => {
    try {
      setError("");
      await updateTask(task._id, {
        ...task,
        status
      });
      await loadTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update status.");
    }
  };

  const closeForm = () => {
    setShowForm(false);
    setForm(emptyForm);
    setEditingId(null);
  };

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon"><ListTodo size={23} /></div>
          <span>TaskFlow</span>
        </div>
        <div className="topbar-right">
          <span className="online-dot"></span>
          <span>Workspace</span>
        </div>
      </header>

      <main className="container">
        <section className="welcome">
          <div>
            <p className="eyebrow">YOUR PERSONAL WORKSPACE</p>
            <h1>My Tasks</h1>
            <p className="subtitle">
              Stay organized, focused, and get things done.
            </p>
          </div>
          <button className="primary-btn" onClick={() => {
            setForm(emptyForm);
            setEditingId(null);
            setError("");
            setShowForm(true);
          }}>
            <Plus size={19} /> Add New Task
          </button>
        </section>

        {error && (
          <div className="error-message">
            <AlertCircle size={18} /> {error}
            <button onClick={() => setError("")}><X size={17} /></button>
          </div>
        )}

        <section className="stats-grid">
          <StatCard title="Total Tasks" value={stats.total}
            icon={<ListTodo />} color="blue" />
          <StatCard title="Pending" value={stats.pending}
            icon={<Clock />} color="orange" />
          <StatCard title="In Progress" value={stats.progress}
            icon={<Edit3 />} color="purple" />
          <StatCard title="Completed" value={stats.completed}
            icon={<CheckCircle2 />} color="green" />
        </section>

        <section className="tasks-section">
          <div className="section-heading">
            <div>
              <h2>All Tasks</h2>
              <p>Manage and track your daily activities</p>
            </div>
            <span className="task-count">{filteredTasks.length} tasks</span>
          </div>

          <div className="filters">
            <div className="search-box">
              <Search size={18} />
              <input
                placeholder="Search tasks..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>

            <select value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}>
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>

            <select value={priorityFilter}
              onChange={e => setPriorityFilter(e.target.value)}>
              <option value="All">All Priorities</option>
              <option value="Low">Low Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="High">High Priority</option>
            </select>
          </div>

          {loading ? (
            <div className="empty-state">Loading tasks...</div>
          ) : filteredTasks.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon"><ListTodo size={30} /></div>
              <h3>No tasks found</h3>
              <p>Create a task or change your filters.</p>
              <button className="primary-btn"
                onClick={() => setShowForm(true)}>
                <Plus size={18} /> Create Task
              </button>
            </div>
          ) : (
            <div className="task-grid">
              {filteredTasks.map(task => (
                <article className="task-card" key={task._id}>
                  <div className="task-card-top">
                    <span className={`priority ${task.priority.toLowerCase()}`}>
                      {task.priority} Priority
                    </span>
                    <div className="task-actions">
                      <button title="Edit task" onClick={() => handleEdit(task)}>
                        <Edit3 size={17} />
                      </button>
                      <button title="Delete task" className="delete-btn"
                        onClick={() => handleDelete(task._id)}>
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>

                  <h3>{task.title}</h3>
                  <p className="task-description">
                    {task.description || "No description provided."}
                  </p>

                  <div className="task-card-bottom">
                    <select
                      className={`status-select ${task.status.toLowerCase().replace(" ", "-")}`}
                      value={task.status}
                      onChange={e => changeStatus(task, e.target.value)}
                    >
                      <option>Pending</option>
                      <option>In Progress</option>
                      <option>Completed</option>
                    </select>
                    <span className="task-date">
                      {new Date(task.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {showForm && (
          <div className="modal-overlay" onClick={closeForm}>
            <div className="modal" onClick={e => e.stopPropagation()}>
              <div className="modal-header">
                <div>
                  <h2>{editingId ? "Edit Task" : "Create New Task"}</h2>
                  <p>Fill in the details below.</p>
                </div>
                <button className="close-btn" onClick={closeForm}>
                  <X size={21} />
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                <label>Task Title *</label>
                <input
                  type="text"
                  placeholder="What needs to be done?"
                  maxLength={100}
                  value={form.title}
                  onChange={e => setForm({...form, title: e.target.value})}
                  required
                />

                <label>Description</label>
                <textarea
                  placeholder="Add some details about this task..."
                  maxLength={500}
                  rows={4}
                  value={form.description}
                  onChange={e => setForm({...form, description: e.target.value})}
                />

                <div className="form-row">
                  <div>
                    <label>Priority</label>
                    <select value={form.priority}
                      onChange={e => setForm({...form, priority: e.target.value})}>
                      <option>Low</option>
                      <option>Medium</option>
                      <option>High</option>
                    </select>
                  </div>
                  <div>
                    <label>Status</label>
                    <select value={form.status}
                      onChange={e => setForm({...form, status: e.target.value})}>
                      <option>Pending</option>
                      <option>In Progress</option>
                      <option>Completed</option>
                    </select>
                  </div>
                </div>

                <div className="modal-actions">
                  <button type="button" className="cancel-btn"
                    onClick={closeForm}>Cancel</button>
                  <button type="submit" className="primary-btn">
                    {editingId ? "Save Changes" : "Create Task"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

function StatCard({ title, value, icon, color }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>{icon}</div>
      <div>
        <p>{title}</p>
        <h2>{value}</h2>
      </div>
    </div>
  );
}

export default App;
