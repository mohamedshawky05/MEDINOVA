import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./footer.css";

export default function Footer() {
  return (
    <footer className="footer pt-5">
      <div className="container">
        <div className="row g-4">
          {/* Get in Touch */}
          <div className="col-md-3">
            <h5 className="footer-title">GET IN TOUCH</h5>
            <p className="text-light small">
              No dolore ipsum accusam no lorem.<br />
              Invidunt sed clita kasd clita et et dolor sed dolor
            </p>
            <p className="text-light small"><i className="fa fa-map-marker-alt me-2"></i>123 Street, New York, USA</p>
            <p className="text-light small"><i className="fa fa-envelope me-2"></i>info@example.com</p>
            <p className="text-light small"><i className="fa fa-phone me-2"></i>+012 345 67890</p>
          </div>

          {/* Quick Links */}
          <div className="col-md-3">
            <h5 className="footer-title">QUICK LINKS</h5>
            <ul className="footer-links">
              <li><i className="fa fa-angle-right"></i> Home</li>
              <li><i className="fa fa-angle-right"></i> About Us</li>
              <li><i className="fa fa-angle-right"></i> Our Services</li>
              <li><i className="fa fa-angle-right"></i> Meet The Team</li>
              <li><i className="fa fa-angle-right"></i> Latest Blog</li>
              <li><i className="fa fa-angle-right"></i> Contact Us</li>
            </ul>
          </div>

          {/* Popular Links */}
          <div className="col-md-3">
            <h5 className="footer-title">POPULAR LINKS</h5>
            <ul className="footer-links">
              <li><i className="fa fa-angle-right"></i> Home</li>
              <li><i className="fa fa-angle-right"></i> About Us</li>
              <li><i className="fa fa-angle-right"></i> Our Services</li>
              <li><i className="fa fa-angle-right"></i> Meet The Team</li>
              <li><i className="fa fa-angle-right"></i> Latest Blog</li>
              <li><i className="fa fa-angle-right"></i> Contact Us</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-md-3">
            <h5 className="footer-title">NEWSLETTER</h5>
            <div className="input-group mb-4">
              <input type="email" className="form-control" placeholder="Your Email Address" />
              <button className="btn btn-info text-white">Sign Up</button>
            </div>
            <h6 className="text-info">FOLLOW US</h6>
            <div className="d-flex gap-2">
              <a className="social"><i className="fab fa-twitter"></i></a>
              <a className="social"><i className="fab fa-facebook-f"></i></a>
              <a className="social"><i className="fab fa-linkedin-in"></i></a>
              <a className="social"><i className="fab fa-instagram"></i></a>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom mt-5 py-3">
        <div className="container d-flex justify-content-between small">
          <span>© Your Site Name. All Rights Reserved.</span>
          <span>Designed by <b>HTML Codex</b> | Distributed by <b>ThemeWagon</b></span>
        </div>
      </div>
    </footer>
  );
}
