import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddJob() {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const job = { title, company, location };

    const response = await fetch("http://localhost:8099/api/jobs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(job),
    });

    if (response.ok) {
      alert("Job Added 🚀");
      navigate("/jobs");
    } else {
      alert("Failed");
    }
  };

  return (
    <div className="addjob-wrapper">

      <div className="addjob-card">

        <h1>➕ Create Job</h1>
        <p>Fill details to post a new job</p>

        <form onSubmit={handleSubmit}>

          <input
            placeholder="Job Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            placeholder="Company Name"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />

          <input
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />

          <button type="submit">Publish Job</button>

        </form>

      </div>

    </div>
  );
}

export default AddJob;