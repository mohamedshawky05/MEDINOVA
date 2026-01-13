import { NavLink } from "react-router-dom";
import "@fortawesome/fontawesome-free/css/all.min.css";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white fixed-top shadow-sm">
      <div className="container">
        {/* Logo */}
        <NavLink className="navbar-brand fw-bold text-info" to="/">
          <i className="fas fa-clinic-medical me-2"></i>
          MEDINOVA
        </NavLink>

        {/* Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive ? "nav-link active text-info fw-bold" : "nav-link"
                }
              >
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  isActive ? "nav-link active text-info fw-bold" : "nav-link"
                }
              >
                About
              </NavLink>
            </li>

            <li className="nav-item dropdown">
              <NavLink
                to="#"
                className="nav-link dropdown-toggle"
                role="button"
                data-bs-toggle="dropdown"
              >
                Pages
              </NavLink>
              <ul className="dropdown-menu">
                <li>
                  <NavLink className="dropdown-item" to="/bloggrid">
                    Blog Grid
                  </NavLink>
                </li>
                <li>
                  <NavLink className="dropdown-item" to="/blogdetail">
                    Blog Detail
                  </NavLink>
                </li>
                <li>
                  <NavLink className="dropdown-item" to="/theteam">
                    The Team
                  </NavLink>
                </li>
                <li>
                  <NavLink className="dropdown-item" to="/testimonial">
                    Testimonial
                  </NavLink>
                </li>
                <li>
                  <NavLink className="dropdown-item" to="/appointment">
                    Appointment
                  </NavLink>
                </li>
                <li>
                  <NavLink className="dropdown-item" to="/search">
                    Search
                  </NavLink>
                </li>
              </ul>
            </li>

            <li className="nav-item">
              <NavLink
                to="/services"
                className={({ isActive }) =>
                  isActive ? "nav-link active text-info fw-bold" : "nav-link"
                }
              >
                Services
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/pricing"
                className={({ isActive }) =>
                  isActive ? "nav-link active text-info fw-bold" : "nav-link"
                }
              >
                Pricing
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  isActive ? "nav-link active text-info fw-bold" : "nav-link"
                }
              >
                Contact
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
