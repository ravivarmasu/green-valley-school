
function Header() {
  return (
    <header className="practice-header">
      <h2>Green Valley School</h2>
      <p>Learning Today, Leading Tomorrow</p>
    </header>
  );
}

function Navbar() {
  return (
    <nav className="practice-navbar">
      <a href="#home">Home</a>
      <a href="#about">About</a>
      <a href="#courses">Courses</a>
      <a href="#contact">Contact</a>
    </nav>
  );
}

function Sidebar() {
  return (
    <aside className="practice-sidebar">
      <h3>Quick Links</h3>
      <ul>
        <li>Student Profile</li>
        <li>Attendance</li>
        <li>Examination</li>
        <li>Results</li>
      </ul>
    </aside>
  );
}

function MainContent() {
  return (
    <main className="practice-main">
      <h2>Welcome to Green Valley School</h2>
      <p>
        Our school provides quality education and helps
        students develop their knowledge and skills.
      </p>

      <h3>Our Facilities</h3>
      <p>Library, Computer Lab, Sports and Science Lab.</p>
    </main>
  );
}

function Footer() {
  return (
    <footer className="practice-footer">
      <p>© 2026 Green Valley School. All rights reserved.</p>
    </footer>
  );
}

function FunctionalLayoutPractice() {
  return (
    <div className="functional-layout">
      <Header />
      <Navbar />

      <div className="practice-content">
        <Sidebar />
        <MainContent />
      </div>

      <Footer />
    </div>
  );
}

export default FunctionalLayoutPractice;
