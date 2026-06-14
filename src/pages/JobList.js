import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function JobList() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:8099/api/jobs")
      .then((res) => res.json())
      .then((data) => setJobs(data))
      .catch((err) => console.log(err));
  }, []);

  // APPLY JOB
  const applyJob = async (id) => {
    const res = await fetch(`http://localhost:8099/api/jobs/apply/${id}`, {
      method: "POST",
    });

    const text = await res.text();
    alert(text);
  };

  // DELETE JOB
  const deleteJob = async (id) => {
    const res = await fetch(`http://localhost:8099/api/jobs/${id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      setJobs((prev) => prev.filter((job) => job.id !== id));
      alert("Deleted Successfully 🚀");
    }
  };

  // EDIT JOB
  const editJob = (job) => {
    navigate("/add-job", { state: job });
  };

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const filteredJobs = jobs.filter((job) =>
    `${job.title} ${job.company} ${job.location}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="page">

      {/* HEADER */}
      <div className="header">

        <h2>💼 Job Portal</h2>

        <div className="header-actions">

          <Link to="/add-job">
            <button>+ Add Job</button>
          </Link>

          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>

        </div>

      </div>

      {/* SEARCH */}
      <input
        className="search"
        placeholder="Search jobs..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* JOB CARDS */}
      <div className="job-grid">

        {filteredJobs.map((job) => (
          <div className="job-card" key={job.id}>

            <h3>💼 {job.title}</h3>
            <p>🏢 {job.company}</p>
            <p>📍 {job.location}</p>

            {/* BUTTONS */}
            <div className="job-actions">

              <button
                className="apply-btn"
                onClick={() => applyJob(job.id)}
              >
                Apply
              </button>

              <button
                className="edit-btn"
                onClick={() => editJob(job)}
              >
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() => deleteJob(job.id)}
              >
                Delete
              </button>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default JobList;