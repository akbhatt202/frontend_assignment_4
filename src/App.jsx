import { useState, useEffect } from "react";
// src/App.jsx

import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  useNavigate,
} from "react-router-dom";

import {
  LayoutDashboard,
  BookOpen,
  CalendarDays,
  BarChart3,
  UserRound,
  Settings,
  Bell,
  Search,
  GraduationCap,
  CheckCircle2,
  Clock3,
  Menu,
  LogOut,
  Moon,
  FileText,
  Trophy,
  Target,
} from "lucide-react";

import "./App.css";

function Layout({ children, darkMode, setDarkMode }) {
  return (
    <div className="container">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <div className="logo">
          <GraduationCap size={28} />
          <h2>StudentPro</h2>
        </div>

        <nav className="nav-links">

          <NavLink to="/" className="nav-item">
            <LayoutDashboard size={20} />
            Dashboard
          </NavLink>

          <NavLink to="/courses" className="nav-item">
            <BookOpen size={20} />
            Courses
          </NavLink>

          <NavLink to="/schedule" className="nav-item">
            <CalendarDays size={20} />
            Schedule
          </NavLink>

          <NavLink to="/analytics" className="nav-item">
            <BarChart3 size={20} />
            Analytics
          </NavLink>

          <NavLink to="/assignments" className="nav-item">
            <FileText size={20} />
            Assignments
          </NavLink>

          <NavLink to="/profile" className="nav-item">
            <UserRound size={20} />
            Profile
          </NavLink>

          <NavLink to="/settings" className="nav-item">
            <Settings size={20} />
            Settings
          </NavLink>

        </nav>

        <div className="sidebar-profile">

          <img
            src="/IMG-20250830-WA0014.jpg"
            alt="profile"
          />

          <div>
            <h4>Ankur</h4>
            <p>BCA Student</p>
          </div>

        </div>

      </aside>

      {/* MAIN */}
      <main className="main-content">

        {/* TOPBAR */}
        <header className="topbar">

          <div className="top-left">
            <Menu />
            <h1>Dashboard</h1>
          </div>

          <div className="top-right">

            <div className="search-box">
              <Search size={18} />
              <input type="text" placeholder="Search anything..." />
            </div>

            <button
            className="icon-btn"
            onClick={() => setDarkMode(!darkMode)}
            >
              <Moon />
            </button>

            <button className="icon-btn">
              <Bell />
            </button>

          </div>

        </header>

        {children}

      </main>
    </div>
  );
}

/* DASHBOARD */

function Dashboard() {
  const navigate = useNavigate();

  return (
    <>
      {/* CARDS */}
      <section className="cards-grid">

        <div className="card">

          <div className="card-icon purple">
            <BookOpen />
          </div>

          <div>
            <h4>Total Courses</h4>
            <h1>8</h1>
            <p>+2 this month</p>
          </div>

        </div>

        <div className="card">

          <div className="card-icon green">
            <CheckCircle2 />
          </div>

          <div>
            <h4>Assignments</h4>
            <h1>12</h1>
            <p>+4 this week</p>
          </div>

        </div>

        <div className="card">

          <div className="card-icon orange">
            <Clock3 />
          </div>

          <div>
            <h4>Attendance</h4>
            <h1>92%</h1>
            <p>Excellent</p>
          </div>

        </div>

        <div className="card">

          <div className="card-icon blue">
            <GraduationCap />
          </div>

          <div>
            <h4>CGPA</h4>
            <h1>8.7</h1>
            <p>Top Performance</p>
          </div>

        </div>

      </section>

      {/* MAIN GRID */}
      <section className="main-grid">

        {/* SCHEDULE */}
        <div className="box">

          <h2>Upcoming Classes</h2>

          <div className="list-item">
            <span>Cloud Computing</span>
            <span>10:00 AM</span>
          </div>

          <div className="list-item">
            <span>Data Structures</span>
            <span>12:30 PM</span>
          </div>

          <div className="list-item">
            <span>Frontend Development</span>
            <span>3:00 PM</span>
          </div>

          <button
            className="primary-btn"
            onClick={() => navigate("/schedule")}
          >
            View Schedule →
          </button>

        </div>

        {/* ACTIVITY */}
        <div className="box">

          <h2>Recent Activity</h2>

          <div className="list-item">
            <span>Uploaded Java Assignment</span>
            <span>2h ago</span>
          </div>

          <div className="list-item">
            <span>Completed React Quiz</span>
            <span>5h ago</span>
          </div>

          <div className="list-item">
            <span>Attendance Updated</span>
            <span>1d ago</span>
          </div>

          <div className="list-item">
            <span>New Course Added</span>
            <span>2d ago</span>
          </div>

        </div>

        {/* PROFILE */}
        <div className="profile-card">

          <img
            src="/IMG-20250830-WA0014.jpg"
            alt="profile"
          />

          <h2>Ankur</h2>

          <p>BCA Student</p>

          <button
            className="primary-btn"
            onClick={() => navigate("/profile")}
          >
            View Profile →
          </button>

        </div>

      </section>
    </>
  );
}

/* COURSES */

function Courses() {
  const courses = [
    "Cloud Computing",
    "Introduction to Discrete Mathematics",
    "Basics of Data Structures",
    "Interactive Front-End Development",
    "Minor Project",
    "Digital Transformation & Industry 4.0",
    "Introduction to Design Thinking",
    "Database Management",
  ];

  return (
    <div className="page">

      <h1 className="page-title">Courses</h1>

      <div className="course-grid">

        {courses.map((course, index) => (
          <div key={index} className="course-card">

            <BookOpen size={30} />

            <h3>{course}</h3>

            <button className="primary-btn">
              Open Course
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}

/* SCHEDULE */

function Schedule() {
  return (
    <div className="page">

      <h1 className="page-title">Today's Schedule</h1>

      <div className="schedule-list">

        <div className="schedule-card">
          <h3>Cloud Computing</h3>
          <p>10:00 AM - 11:30 AM</p>
        </div>

        <div className="schedule-card">
          <h3>Data Structures</h3>
          <p>12:30 PM - 2:00 PM</p>
        </div>

        <div className="schedule-card">
          <h3>Frontend Development</h3>
          <p>3:00 PM - 4:30 PM</p>
        </div>

      </div>

    </div>
  );
}

/* ANALYTICS */

function Analytics() {
  return (
    <div className="page">

      <h1 className="page-title">Analytics</h1>

      <div className="analytics-grid">

        <div className="analytics-card">
          <Target size={40} />
          <h2>92%</h2>
          <p>Attendance</p>
        </div>

        <div className="analytics-card">
          <FileText size={40} />
          <h2>12</h2>
          <p>Assignments Completed</p>
        </div>

        <div className="analytics-card">
          <Trophy size={40} />
          <h2>8.7</h2>
          <p>CGPA</p>
        </div>

      </div>

    </div>
  );
}

/* ASSIGNMENTS */

function Assignments() {
  return (
    <div className="page">

      <h1 className="page-title">Assignments</h1>

      <div className="assignment-list">

        <div className="assignment-card">
          <h3>React Dashboard UI</h3>
          <p>Due: Tomorrow</p>
        </div>

        <div className="assignment-card">
          <h3>Data Structure Linked List</h3>
          <p>Due: Friday</p>
        </div>

        <div className="assignment-card">
          <h3>Cloud Computing Notes</h3>
          <p>Due: Monday</p>
        </div>

      </div>

    </div>
  );
}

/* PROFILE */

function Profile() {
  return (
    <div className="page">

      <div className="profile-page">

        <img
          src="/IMG-20250830-WA0014.jpg"
          alt="profile"
        />

        <h1>Ankur</h1>

        <p>BCA (Ai & DS)</p>

        <div className="profile-info">
          <p>Roll.No: 2501060186</p>
          <p>Email: ankurbhatt46@gmail.com</p>
          <p>University: K.R Mangalam University</p>
          <p>Semester: 2nd Semester</p>
          <p>CGPA: 8.7</p>
        </div>

      </div>

    </div>
  );
}

/* SETTINGS */

function SettingsPage() {
  return (
    <div className="page">

      <h1 className="page-title">Settings</h1>

      <div className="settings-list">

        <div className="settings-card">
          Dark Mode
        </div>

        <div className="settings-card">
          Notifications
        </div>

        <div className="settings-card">
          Privacy & Security
        </div>

        <div className="settings-card logout">
          <LogOut />
          Logout
        </div>

      </div>

    </div>
  );
}

/* APP */

export default function App() {

  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {

    if (darkMode) {
      document.body.classList.add("dark");
      document.body.classList.remove("light");
    } else {
      document.body.classList.add("light");
      document.body.classList.remove("dark");
    }

  }, [darkMode]);

  return (
    <BrowserRouter>

      <Layout
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      >

        <Routes>

          <Route path="/" element={<Dashboard />} />

          <Route path="/courses" element={<Courses />} />

          <Route path="/schedule" element={<Schedule />} />

          <Route path="/analytics" element={<Analytics />} />

          <Route path="/assignments" element={<Assignments />} />

          <Route path="/profile" element={<Profile />} />

          <Route path="/settings" element={<SettingsPage />} />

        </Routes>

      </Layout>

    </BrowserRouter>
  );
}