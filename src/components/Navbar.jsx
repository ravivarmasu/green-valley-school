
import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [portalOpen, setPortalOpen] = useState(false);

  // Close navigation menus after clicking a link
  function closeMenus() {
    setMenuOpen(false);
    setPortalOpen(false);
  }

  return (
    <nav className="main-navbar">

      {/* MOBILE MENU BUTTON */}
      <button
        className="menu-toggle"
        type="button"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
      >
        ☰
      </button>

      {/* NAVIGATION LINKS */}
      <div className={`nav-links ${menuOpen ? "active" : ""}`}>

        <Link to="/" onClick={closeMenus}>
          Home
        </Link>

        <a href="/#about" onClick={closeMenus}>
          About
        </a>

        <a href="/#facilities" onClick={closeMenus}>
          Facilities
        </a>

        <a href="/#academics" onClick={closeMenus}>
          Academics
        </a>

        <a href="/#faculty" onClick={closeMenus}>
          Faculty
        </a>

        <a href="/#admissions" onClick={closeMenus}>
          Admissions
        </a>

        <Link to="/employees" onClick={closeMenus}>
          Employees
        </Link>

        {/* ONLINE PORTALS DROPDOWN */}
        <div className="portal-dropdown">

          <button
            type="button"
            className="portal-button"
            onClick={() => setPortalOpen(!portalOpen)}
            aria-expanded={portalOpen}
          >
            Online Portals ▾
          </button>

          {portalOpen && (
            <div className="portal-menu">

              {/* OWNER LOGIN */}
              <Link
                to="/owner-login"
                onClick={closeMenus}
              >
                🔐 Owner Login
              </Link>

              {/* STUDENT LOGIN */}
              <Link
                to="/student-login"
                onClick={closeMenus}
              >
                🎓 Student Login
              </Link>

              {/* TEACHER LOGIN */}
              <Link
                to="/teacher-login"
                onClick={closeMenus}
              >
                👩‍🏫 Teacher Login
              </Link>

            </div>
          )}

        </div>

      </div>
    </nav>
  );
}

export default Navbar;
