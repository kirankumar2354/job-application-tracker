
import { useEffect, useState } from "react";
import "./App.css";

const initialApplications = [
  {
    id: 1,
    company: "Google",
    role: "Python Developer",
    location: "Hyderabad",
    date: "2026-12-20",
    status: "Interview",
    type: "Full Time",
  },
  {
    id: 2,
    company: "Infosys",
    role: "React Developer",
    location: "Bangalore",
    date: "2026-12-22",
    status: "Applied",
    type: "Full Time",
  },
  {
    id: 3,
    company: "TCS",
    role: "Junior Python Developer",
    location: "Hyderabad",
    date: "2026-12-24",
    status: "Rejected",
    type: "Full Time",
  },
];

function App() {
  const [applications, setApplications] = useState(() => {
    const saved = localStorage.getItem("jobApplications");
    return saved ? JSON.parse(saved) : initialApplications;
  });

  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    company: "",
    role: "",
    location: "",
    date: new Date().toISOString().split("T")[0],
    status: "Applied",
    type: "Full Time",
  });

  useEffect(() => {
    localStorage.setItem(
      "jobApplications",
      JSON.stringify(applications)
    );
  }, [applications]);

  const total = applications.length;
  const applied = applications.filter(
    (app) => app.status === "Applied"
  ).length;
  const interviews = applications.filter(
    (app) => app.status === "Interview"
  ).length;
  const selected = applications.filter(
    (app) => app.status === "Selected"
  ).length;
  const rejected = applications.filter(
    (app) => app.status === "Rejected"
  ).length;

  const filteredApplications = applications.filter((app) => {
    const matchesSearch =
      app.company.toLowerCase().includes(search.toLowerCase()) ||
      app.role.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      filterStatus === "All" || app.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId !== null) {
      setApplications(
        applications.map((app) =>
          app.id === editId ? { ...formData, id: editId } : app
        )
      );
    } else {
      const newApplication = {
        ...formData,
        id: Date.now(),
      };

      setApplications([newApplication, ...applications]);
    }

    resetForm();
  };

  const resetForm = () => {
    setFormData({
      company: "",
      role: "",
      location: "",
      date: new Date().toISOString().split("T")[0],
      status: "Applied",
      type: "Full Time",
    });
    setEditId(null);
    setShowForm(false);
  };

  const handleEdit = (app) => {
    setFormData({
      company: app.company,
      role: app.role,
      location: app.location,
      date: app.date,
      status: app.status,
      type: app.type,
    });

    setEditId(app.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (confirmDelete) {
      setApplications(
        applications.filter((app) => app.id !== id)
      );
    }
  };

  const getStatusClass = (status) => {
    return status.toLowerCase();
  };

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="logo">
          <span className="logo-icon">J</span>
          <h2>JobTrack</h2>
        </div>

        <div className="sidebar-menu">
          <p className="menu-heading">MENU</p>
          <div className="menu-item active">
            <span>▦</span> Dashboard
          </div>
          <div className="menu-item">
            <span>▤</span> Applications
          </div>
        </div>

        <div className="sidebar-bottom">
          <div className="profile">
            <div className="avatar">K</div>
            <div>
              <h4>My Profile</h4>
              <p>Job Seeker</p>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back! Here's your job search overview.</p>
          </div>

          <button
            className="add-button"
            onClick={() => {
              resetForm();
              setShowForm(true);
            }}
          >
            + Add Application
          </button>
        </header>

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon purple">▦</div>
            <p>Total Applications</p>
            <h2>{total}</h2>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue">◷</div>
            <p>Applied</p>
            <h2>{applied}</h2>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">♧</div>
            <p>Interviews</p>
            <h2>{interviews}</h2>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">✓</div>
            <p>Selected</p>
            <h2>{selected}</h2>
          </div>

          <div className="stat-card">
            <div className="stat-icon red">×</div>
            <p>Rejected</p>
            <h2>{rejected}</h2>
          </div>
        </section>

        <section className="applications-section">
          <div className="section-header">
            <div>
              <h2>My Applications</h2>
              <p>Manage and track all your job applications.</p>
            </div>
          </div>

          <div className="filters">
            <input
              type="text"
              placeholder="Search company or role..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Job Role</th>
                  <th>Location</th>
                  <th>Applied Date</th>
                  <th>Status</th>
                  <th>Job Type</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredApplications.length > 0 ? (
                  filteredApplications.map((app) => (
                    <tr key={app.id}>
                      <td className="company-name">{app.company}</td>
                      <td>{app.role}</td>
                      <td>{app.location}</td>
                      <td>{app.date}</td>
                      <td>
                        <span
                          className={`status ${getStatusClass(
                            app.status
                          )}`}
                        >
                          {app.status}
                        </span>
                      </td>
                      <td>{app.type}</td>
                      <td>
                        <div className="action-buttons">
                          <button
                            className="edit-btn"
                            onClick={() => handleEdit(app)}
                          >
                            Edit
                          </button>
                          <button
                            className="delete-btn"
                            onClick={() => handleDelete(app.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="empty-message">
                      No applications found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {showForm && (
          <div className="modal-overlay">
            <div className="modal">
              <div className="modal-header">
                <h2>
                  {editId !== null
                    ? "Edit Application"
                    : "Add New Application"}
                </h2>

                <button
                  className="close-button"
                  onClick={resetForm}
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                <label>Company Name</label>
                <input
                  type="text"
                  name="company"
                  placeholder="Enter company name"
                  value={formData.company}
                  onChange={handleChange}
                  required
                />

                <label>Job Role</label>
                <input
                  type="text"
                  name="role"
                  placeholder="Enter job role"
                  value={formData.role}
                  onChange={handleChange}
                  required
                />

                <label>Location</label>
                <input
                  type="text"
                  name="location"
                  placeholder="Enter location"
                  value={formData.location}
                  onChange={handleChange}
                  required
                />

                <label>Applied Date</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />

                <label>Application Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="Applied">Applied</option>
                  <option value="Interview">Interview</option>
                  <option value="Selected">Selected</option>
                  <option value="Rejected">Rejected</option>
                </select>

                <label>Job Type</label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                >
                  <option value="Full Time">Full Time</option>
                  <option value="Part Time">Part Time</option>
                  <option value="Internship">Internship</option>
                  <option value="Remote">Remote</option>
                </select>

                <div className="form-buttons">
                  <button
                    type="button"
                    className="cancel-button"
                    onClick={resetForm}
                  >
                    Cancel
                  </button>

                  <button type="submit" className="save-button">
                    {editId !== null ? "Update Application" : "Save Application"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <footer>
          <p>JobTrack © 2026 | Manage your career journey</p>
        </footer>
      </main>
    </div>
  );
}

export default App;
