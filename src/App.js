import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Login from "./pages/Login";
import JobList from "./pages/JobList";
import AddJob from "./pages/AddJob";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "dark" : "light"}>

      {/* TOGGLE BUTTON */}
      <button
        className="theme-toggle"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
      </button>

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/jobs" element={<JobList />} />
          <Route path="/add-job" element={<AddJob />} />
        </Routes>
      </BrowserRouter>

    </div>
  );
}

export default App;