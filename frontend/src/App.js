import React, { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("");

  // useEffect(() => {
  //   fetch("http://localhost:5000/")
  //     .then((res) => res.text())
  //     .then((data) => {
  //       console.log("Response from backend:", data);
  //       setMessage(data);
  //     })
  //     .catch((err) => console.error("Error fetching backend:", err));
  // }, []);

  // return (
  //   <div style={{ textAlign: "center", marginTop: "50px" }}>
  //     <h1>🚀 My Portfolio</h1>
  //     <p>Frontend and Backend connection check:</p>
  //     <h2 style={{ color: "green" }}>{message || "Loading..."}</h2>
  //   </div>
  // );

  const [projects, setProjects] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    github: "",
  });
  const [editingId, setEditingId] = useState(null); // Track which project is being edited

  // const [message, setMessage] = useState("");

   useEffect(() => {
    fetchProjects();
  }, []);

  // Fetch projects from backend
  const fetchProjects = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/projects");
      const data = await res.json();
      setProjects(data);
    } catch (error) {
      console.error("Error fetching projects:", error);
    }
  };
  /* fetch("http://localhost:5000/api/projects")
      .then((res) => res.json())
      .then((data) => {
        console.log("Projects:", data);
        setProjects(data);
      })
      .catch((err) => console.error("Error fetching projects:", err)); */

  // Handle form field changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    if (editingId) {
      // EDIT project
      const res = await fetch(`http://localhost:5000/api/projects/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setMessage("✅ Project updated!");
        setEditingId(null);
        setFormData({ title: "", description: "", github: "" });
        fetchProjects(); // Refresh list
      }
    } else {
      // ADD new project
      const res = await fetch("http://localhost:5000/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setMessage("✅ Project added successfully!");
        setFormData({ title: "", description: "", github: "" });
        fetchProjects(); // Refresh list
      } else {
        setMessage("❌ Error adding project");
      }
    }
    } catch (error) {
      console.error("Error:", error);
      setMessage("❌ Error submitting project");
    }
  };

  // onclick edit action
  const handleEdit = project => {
    setEditingId(project._id);
    setFormData({ title: project.title, description: project.description, github: project.github || "" });
  };

  // onclick delete action
  const handleDelete = async id => {
    if (!window.confirm("Are you sure you want to delete this project?")) return;
    try {
      const res = await fetch(`http://localhost:5000/api/projects/${id}`, { method: "DELETE" });
      if (res.ok) {
        setMessage("✅ Project deleted!");
        fetchProjects();
      }
    } catch (err) {
      console.error(err);
      setMessage("❌ Error deleting project");
    }
  };

 return (
    <div style={{ textAlign: "center", margin: "40px auto", width: "80%" }}>
      <h1>🚀 My Portfolio</h1>

      <h2>{editingId ? "Edit Project" : "Add New Project"}</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px", width: "50%", margin: "0 auto" }}>
        <input name="title" placeholder="Project title" value={formData.title} onChange={handleChange} required />
        <textarea name="description" placeholder="Project description" value={formData.description} onChange={handleChange} required />
        <input name="github" placeholder="GitHub link" value={formData.github} onChange={handleChange} />
        <button type="submit" style={{ backgroundColor: "#007bff", color: "white", padding: "10px", border: "none", borderRadius: "5px", cursor: "pointer" }}>
          {editingId ? "Update Project" : "Add Project"}
        </button>
      </form>

      {message && <p>{message}</p>}

      <h2 style={{ marginTop: "40px" }}>My Projects</h2>
      {projects.length === 0 ? (
        <p>No projects found.</p>
      ) : (
        projects.map(p => (
          <div key={p._id} style={{ border: "1px solid #ccc", borderRadius: "10px", padding: "15px", margin: "10px auto", width: "60%", textAlign: "left" }}>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            {p.github && <a href={p.github} target="_blank" rel="noreferrer">View on GitHub</a>}
            <div style={{ marginTop: "10px" }}>
              <button onClick={() => handleEdit(p)} style={{ marginRight: "10px" }}>Edit</button>
              <button onClick={() => handleDelete(p._id)}>Delete</button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default App;
