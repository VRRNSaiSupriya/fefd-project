import { useState } from "react";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("student");

  return (
    <div className="App">
      <header className="header">
        <h1>InnovaTrack</h1>
        <p>Innovation & Portfolio Management Portal</p>
      </header>

      <nav className="navbar">
        <button
          className={activeTab === "student" ? "active" : ""}
          onClick={() => setActiveTab("student")}
        >
          Student Dashboard
        </button>
        <button
          className={activeTab === "teacher" ? "active" : ""}
          onClick={() => setActiveTab("teacher")}
        >
          Teacher Dashboard
        </button>
      </nav>

      {activeTab === "student" ? <StudentDashboard /> : <TeacherDashboard />}

      <footer className="footer">
        © 2025 InnovaTrack | Smart Student Project Management
      </footer>
    </div>
  );
}

function StudentDashboard() {
  return (
    <div className="container">
      <h2>Student Portfolio</h2>
      <form>
        <label>Student Name:</label>
        <input type="text" placeholder="Enter your name" />

        <label>Project Title:</label>
        <input type="text" placeholder="Enter project title" />

        <label>Project Description:</label>
        <textarea rows="4" placeholder="Describe your project..."></textarea>

        <label>Upload Project File / Media:</label>
        <input type="file" />

        <label>Project Progress (%):</label>
        <input type="number" placeholder="Enter completion percentage" />

        <button type="submit">Upload / Update Project</button>
      </form>
    </div>
  );
}

function TeacherDashboard() {
  return (
    <div className="container">
      <h2>Teacher / Admin Dashboard</h2>
      <form>
        <label>Student Name:</label>
        <input type="text" placeholder="Search by student name" />

        <label>Review Project:</label>
        <textarea rows="4" placeholder="Enter feedback or comments..."></textarea>

        <label>Project Status:</label>
        <select>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="revision">Needs Revision</option>
        </select>

        <button type="submit">Submit Feedback</button>
      </form>
    </div>
  );
}

export default App;
