import React from "react";

function Footer() {
  return (
    <footer className="container py-5">
      <div className="row">
        {/* Logo + Socials */}
        <div className="col-md-3 mb-4">
          <img
            src="https://www.nscc.ca/img/designelements/header/nscc-logo-name.png"
            alt="Logo"
            className="mb-3 p-2 rounded-3 img-fluid" style={{ backgroundColor: '#164181ff', width: 'auto' }}
          />

          <div className="d-flex gap-3">
            <i className="bi bi-twitter-x fs-4"></i>
            <i className="bi bi-instagram fs-4"></i>
            <i className="bi bi-youtube fs-4"></i>
            <i className="bi bi-linkedin fs-4"></i>
          </div>
        </div>

        {/* Academics */}
        <div className="col-md-3 mb-4">
          <h5 className="fw-bold">Academics</h5>
          <ul className="list-unstyled mt-2">
            <li><a href="#" className="text-decoration-none text-dark">Programs & Courses</a></li>
            <li><a href="#" className="text-decoration-none text-dark">Continuing Education</a></li>
            <li><a href="#" className="text-decoration-none text-dark">Academic Calendar</a></li>
            <li><a href="#" className="text-decoration-none text-dark">Online Learning</a></li>
            <li><a href="#" className="text-decoration-none text-dark">Library Services</a></li>
            <li><a href="#" className="text-decoration-none text-dark">Student Success</a></li>
            <li><a href="#" className="text-decoration-none text-dark">Tutoring Services</a></li>
          </ul>
        </div>

        {/* Campus Life */}
        <div className="col-md-3 mb-4">
          <h5 className="fw-bold">Campus Life</h5>
          <ul className="list-unstyled mt-2">
            <li><a href="#" className="text-decoration-none text-dark">Student Services</a></li>
            <li><a href="#" className="text-decoration-none text-dark">Housing</a></li>
            <li><a href="#" className="text-decoration-none text-dark">Athletics</a></li>
            <li><a href="#" className="text-decoration-none text-dark">Student Clubs</a></li>
            <li><a href="#" className="text-decoration-none text-dark">Career Services</a></li>
            <li><a href="#" className="text-decoration-none text-dark">Health & Wellness</a></li>
            <li><a href="#" className="text-decoration-none text-dark">Campus Events</a></li>
          </ul>
        </div>

        {/* Quick Links */}
        <div className="col-md-3 mb-4">
          <h5 className="fw-bold">Quick Links</h5>
          <ul className="list-unstyled mt-2">
            <li><a href="#" className="text-decoration-none text-dark">Apply Now</a></li>
            <li><a href="#" className="text-decoration-none text-dark">Contact Us</a></li>
            <li><a href="#" className="text-decoration-none text-dark">Campus Map</a></li>
            <li><a href="#" className="text-decoration-none text-dark">Emergency Info</a></li>
            <li><a href="#" className="text-decoration-none text-dark">Accessibility</a></li>
            <li><a href="#" className="text-decoration-none text-dark">Privacy Policy</a></li>
            <li><a href="#" className="text-decoration-none text-dark">Alumni</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;