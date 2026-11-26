
import { useState, useEffect } from "react";

import { getTeachers } from "../data/teachers";

import {
  getTeacherAvailability,
  subscribeToAvailability
} from "../data/teacherAvailability";

import DepartmentCard from "../components/DepartmentCard";
import StudentPortal from "./StudentPortal";
import Navbar from "../components/Navbar";

function Home() {
  const [searchFaculty, setSearchFaculty] = useState("");

  const [teachers, setTeachers] = useState(() => getTeachers());

  const [teacherAvailability, setTeacherAvailability] = useState(
    () => getTeacherAvailability()
  );

  // Update teacher details when the owner changes them
  useEffect(() => {
    function updateTeachers() {
      setTeachers(getTeachers());
    }

    updateTeachers();

    window.addEventListener("teachersUpdated", updateTeachers);
    window.addEventListener("storage", updateTeachers);
    window.addEventListener("focus", updateTeachers);

    return () => {
      window.removeEventListener("teachersUpdated", updateTeachers);
      window.removeEventListener("storage", updateTeachers);
      window.removeEventListener("focus", updateTeachers);
    };
  }, []);

  // Update teacher availability
  useEffect(() => {
    function updateAvailability() {
      setTeacherAvailability(getTeacherAvailability());
    }

    updateAvailability();

    return subscribeToAvailability(updateAvailability);
  }, []);

  // School facilities
  const facilities = [
    {
      icon: "📚",
      title: "Digital Library",
      description:
        "A comfortable reading environment with books, learning materials and digital resources."
    },
    {
      icon: "💻",
      title: "Computer Laboratory",
      description:
        "Modern computer facilities that help students develop practical technology skills."
    },
    {
      icon: "🔬",
      title: "Science Laboratory",
      description:
        "Hands-on experiments that encourage curiosity, discovery and scientific thinking."
    },
    {
      icon: "⚽",
      title: "Sports and Recreation",
      description:
        "Sports activities that promote fitness, teamwork and a healthy lifestyle."
    },
    {
      icon: "🎨",
      title: "Arts and Creativity",
      description:
        "Opportunities for students to express their talents through art and creative activities."
    },
    {
      icon: "🚌",
      title: "Transport Facilities",
      description:
        "School transport arrangements designed to support students and their families."
    }
  ];

  // Academic departments
  const departments = [
    {
      id: 1,
      name: "Computer Science",
      description:
        "Explore programming, computers, technology and digital innovation.",
      icon: "💻"
    },
    {
      id: 2,
      name: "Mathematics",
      description:
        "Build logical thinking, analytical skills and problem-solving abilities.",
      icon: "📐"
    },
    {
      id: 3,
      name: "Science",
      description:
        "Discover physics, chemistry, biology and the world around us.",
      icon: "🔬"
    },
    {
      id: 4,
      name: "Languages",
      description:
        "Improve communication, reading, writing and language skills.",
      icon: "📖"
    }
  ];

  // School leadership
  const schoolLeaders = [
    {
      id: 1,
      role: "Owner",
      name: "School Owner",
      description:
        "Provides overall direction and supports the development of the institution.",
      icon: "👨‍💼"
    },
    {
      id: 2,
      role: "Principal",
      name: "School Principal",
      description:
        "Leads academic activities and manages the school's daily operations.",
      icon: "👩‍🏫"
    },
    {
      id: 3,
      role: "Vice Principal",
      name: "School Vice Principal",
      description:
        "Supports teachers, students and academic administration.",
      icon: "👨‍🏫"
    }
  ];

  // Search teachers by name
  const filteredTeachers = teachers.filter((teacher) =>
    String(teacher.name || "")
      .toLowerCase()
      .includes(searchFaculty.trim().toLowerCase())
  );

  return (
    <div className="home-page">

      {/* SCHOOL HEADER */}
      <header className="school-header">
        <div className="school-brand">
          <div className="school-logo">🌿</div>

          <div className="school-name">
            <h1>Green Valley School</h1>
            <p>Learning Today, Leading Tomorrow</p>
          </div>
        </div>

        <div className="header-contact">
          <span>📞 Admissions & Enquiries</span>
          <a href="tel:+919876543210">+91 98765 43210</a>
        </div>
      </header>

      {/* NAVIGATION */}
      <Navbar />

      {/* HERO SECTION */}
      <section className="hero-section" id="home">
        <div className="hero-content">
          <span className="hero-label">
            WELCOME TO GREEN VALLEY SCHOOL
          </span>

          <h2>
            Discover Your Potential.
            <br />
            Build Your Future.
          </h2>

          <p>
            We inspire young minds through quality education,
            creative learning, modern facilities and strong values.
            Every student deserves an opportunity to shine.
          </p>

          <div className="hero-buttons">
            <a href="#about" className="hero-button">
              Explore Our School
            </a>

            <a href="#contact" className="btn btn-danger enquire-btn">
              Contact Us
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about-section" id="about">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=900"
            alt="Students learning in a classroom"
          />
        </div>

        <div className="about-content">
          <span className="section-label">ABOUT OUR SCHOOL</span>

          <h2>Education That Creates Opportunities</h2>

          <p>
            Green Valley School is committed to creating a positive
            learning environment where students can discover their
            strengths and develop their abilities.
          </p>

          <p>
            We focus on academic excellence, creativity, discipline,
            communication and personal development to help every
            student prepare for the future.
          </p>

          <a href="#facilities" className="learn-button">
            Discover Our Facilities →
          </a>
        </div>
      </section>

      {/* FACILITIES SECTION */}
      <section className="facilities-section" id="facilities">
        <div className="section-heading">
          <span className="section-label">CAMPUS LIFE</span>
          <h2>Our School Facilities</h2>
          <p>
            Providing students with opportunities to learn,
            explore and grow.
          </p>
        </div>

        <div className="facilities-grid">
          {facilities.map((item) => (
            <div className="facility-card" key={item.title}>
              <div className="facility-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ACADEMIC DEPARTMENTS */}
      <section className="departments-section" id="academics">
        <div className="section-heading">
          <span className="section-label">ACADEMIC EXCELLENCE</span>
          <h2>Our Academic Departments</h2>
          <p>
            Helping students develop knowledge and skills
            across different subjects.
          </p>
        </div>

        <div className="departments-grid">
          {departments.map((department) => (
            <DepartmentCard
              key={department.id}
              name={department.name}
              description={department.description}
              icon={department.icon}
            />
          ))}
        </div>
      </section>

      {/* STUDENT PORTAL */}
      <StudentPortal />

      {/* SCHOOL LEADERSHIP AND TEACHER SEARCH */}
      <section className="faculty-section" id="faculty">
        <div className="section-heading">
          <span className="section-label">OUR MANAGEMENT</span>
          <h2>Meet Our School Leadership</h2>
          <p>
            Dedicated leadership supporting the school's
            academic and administrative activities.
          </p>
        </div>

        <div className="faculty-grid">
          {schoolLeaders.map((leader) => (
            <div className="teacher-card leader-card" key={leader.id}>
              <div className="leader-icon">{leader.icon}</div>
              <h3>{leader.role}</h3>
              <h4>{leader.name}</h4>
              <p>{leader.description}</p>
            </div>
          ))}
        </div>

        {/* TEACHER SEARCH */}
        <div className="section-heading teacher-search-heading">
          <span className="section-label">OUR TEACHING TEAM</span>
          <h2>Find Your Teacher</h2>
          <p>
            Search for a teacher by name to view their information
            and current availability.
          </p>
        </div>

        <div className="faculty-search-container">
          <input
            type="text"
            placeholder="Enter teacher name..."
            value={searchFaculty}
            onChange={(e) => setSearchFaculty(e.target.value)}
            className="faculty-search"
          />

          {searchFaculty && (
            <button
              type="button"
              className="clear-search"
              onClick={() => setSearchFaculty("")}
            >
              Clear Search ✕
            </button>
          )}
        </div>

        {searchFaculty.trim() !== "" && (
          <div className="teacher-search-results">
            {filteredTeachers.length > 0 ? (
              filteredTeachers.map((teacher) => {
                const availability = teacherAvailability.find(
                  (item) =>
                    String(item.id) === String(teacher.id)
                );

                return (
                  <div className="teacher-card" key={teacher.id}>
                    <div className="leader-icon">👩‍🏫</div>

                    <h3>{teacher.name}</h3>

                    <p>
                      <strong>Subject:</strong> {teacher.subject}
                    </p>

                    <p>
                      <strong>Qualification:</strong>{" "}
                      {teacher.qualification}
                    </p>

                    <p className="teacher-availability-status">
                      <strong>Availability:</strong>{" "}
                      {availability?.status || "Not Updated"}
                    </p>
                  </div>
                );
              })
            ) : (
              <p className="no-faculty">
                No teacher found. Please check the name and try again.
              </p>
            )}
          </div>
        )}
      </section>

      {/* SCHOOL STATISTICS */}
      <section className="school-stats">
        <div className="stat-card">
          <h3>1,250+</h3>
          <p>Students</p>
        </div>

        <div className="stat-card">
          <h3>85+</h3>
          <p>Teachers</p>
        </div>

        <div className="stat-card">
          <h3>12</h3>
          <p>Departments</p>
        </div>

        <div className="stat-card">
          <h3>25+</h3>
          <p>Years of Excellence</p>
        </div>
      </section>

      {/* ADMISSION SECTION */}
      <section className="admission-section" id="admissions">
        <span className="section-label">JOIN OUR SCHOOL</span>

        <h2>Admissions Open for 2026–2027</h2>

        <p>
          Give your child the opportunity to learn, grow
          and build a bright future with us.
        </p>

        <a href="#contact" className="btn btn-danger enquire-btn">
          Enquire Now
        </a>
      </section>

      {/* CONTACT SECTION */}
      <section className="contact-section" id="contact">
        <div className="section-heading">
          <span className="section-label">GET IN TOUCH</span>
          <h2>Contact Green Valley School</h2>
          <p>
            Have questions about admissions or school facilities?
            We would be happy to hear from you.
          </p>
        </div>

        <div className="contact-grid">

          <div className="contact-card">
            <div className="contact-icon">📧</div>
            <h3>Email Us</h3>
            <p>Send us your enquiries.</p>
            <a href="mailto:info@greenvalleyschool.example">
              info@greenvalleyschool.example
            </a>
          </div>

          <div className="contact-card">
            <div className="contact-icon">📞</div>
            <h3>Call Us</h3>
            <p>Speak with our school office.</p>
            <a href="tel:+919876543210">
              +91 98765 43210
            </a>
          </div>

          <div className="contact-card">
            <div className="contact-icon">📍</div>
            <h3>Visit Us</h3>
            <p>We welcome you to our school campus.</p>
            <span>School Campus, Tamil Nadu, India</span>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="school-footer">
        <h2>🌿 Green Valley School</h2>

        <p>Learning Today, Leading Tomorrow</p>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#academics">Academics</a>
          <a href="#admissions">Admissions</a>
          <a href="#contact">Contact</a>
        </div>

        <p className="copyright">
          © 2026 Green Valley School. All Rights Reserved.
        </p>
      </footer>

    </div>
  );
}

export default Home;
