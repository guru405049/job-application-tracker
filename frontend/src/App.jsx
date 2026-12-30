import { useEffect, useState } from "react";
import "./App.css";

// Job Application Tracker - React frontend
// Skills: React.js, JavaScript, REST API calls (fetch)
const API = "http://localhost:5000/api";
const STATUSES = ["Applied", "Interview", "Offer", "Rejected"];

export default function App() {
  const [apps, setApps] = useState([]);
  const [stats, setStats] = useState({ total: 0, interviews: 0, offers: 0 });
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [form, setForm] = useState({
    company: "",
    role: "",
    status: "Applied",
    applied_date: "",
    interview_date: "",
    notes: "",
  });

  // READ: load applications from Python backend
  async function loadApps() {
    const params = new URLSearchParams({ search, status: statusFilter });
    const res = await fetch(`${API}/applications?${params}`);
    setApps(await res.json());
    const s = await fetch(`${API}/stats`);
    setStats(await s.json());
  }

  useEffect(() => {
    loadApps();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, statusFilter]);

  // CREATE: add new application
  async function handleSubmit(e) {
    e.preventDefault();
    await fetch(`${API}/applications`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setForm({ company: "", role: "", status: "Applied", applied_date: "", interview_date: "", notes: "" });
    loadApps();
  }

  // UPDATE: change status of one application
  async function changeStatus(app, newStatus) {
    await fetch(`${API}/applications/${app.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...app, status: newStatus }),
    });
    loadApps();
  }

  // DELETE: remove one application
  async function removeApp(id) {
    await fetch(`${API}/applications/${id}`, { method: "DELETE" });
    loadApps();
  }

  return (
    <div className="page">
      <h1>Job Application Tracker</h1>
      <p className="sub">Track companies, interviews and offers in one place.</p>

      <div className="stats">
        <div>Total Applied: <b>{stats.total}</b></div>
        <div>Interviews: <b>{stats.interviews}</b></div>
        <div>Offers: <b>{stats.offers}</b></div>
      </div>

      <form className="card" onSubmit={handleSubmit}>
        <h2>Add Application</h2>
        <input placeholder="Company name" required value={form.company}
          onChange={(e) => setForm({ ...form, company: e.target.value })} />
        <input placeholder="Job role" required value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })} />
        <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
        <label>Applied date
          <input type="date" value={form.applied_date}
            onChange={(e) => setForm({ ...form, applied_date: e.target.value })} />
        </label>
        <label>Interview date
          <input type="date" value={form.interview_date}
            onChange={(e) => setForm({ ...form, interview_date: e.target.value })} />
        </label>
        <textarea placeholder="Preparation notes" value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })} />
        <button type="submit">Add Application</button>
      </form>

      <div className="filters">
        <input placeholder="Search company or role" value={search}
          onChange={(e) => setSearch(e.target.value)} />
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">All statuses</option>
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>

      <div className="list">
        {apps.length === 0 && <p>No applications yet. Add your first one above.</p>}
        {apps.map((app) => (
          <div className="card" key={app.id}>
            <h3>{app.company} — {app.role}</h3>
            <p>Status: <b>{app.status}</b></p>
            {app.applied_date && <p>Applied: {app.applied_date}</p>}
            {app.interview_date && <p>Interview: {app.interview_date}</p>}
            {app.notes && <p>Notes: {app.notes}</p>}
            <select value={app.status} onChange={(e) => changeStatus(app, e.target.value)}>
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
            <button className="danger" onClick={() => removeApp(app.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
