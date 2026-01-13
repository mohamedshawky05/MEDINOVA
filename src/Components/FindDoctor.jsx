import React from "react";
import imges from "../assets/images/team-1.jpg"
export default function FindDoctor() {
  const doctors = Array.from({ length: 6 });

  return (
    <div className="container my-5">
      {/* Header */}
      <div className="text-center mb-5 ">
        <small className="text-info fw-semibold ">FIND A DOCTOR</small>
        <h2 className="fw-bold mt-2">Find A Healthcare Professionals</h2>
        <p className="text-muted mx-auto" style={{ maxWidth: "600px" }}>
          Duo ipsum erat stet dolor sea ut nonumy tempor. Tempor duo lorem eos
          sit sed ipsum takimata ipsum sit est.
        </p>
      </div>

      {/* Search */}
      <div className="row justify-content-center mb-5">
        <div className="col-lg-8">
          <div className="input-group shadow-sm">
            <select className="form-select">
              <option>Department</option>
              <option>Cardiology</option>
              <option>Neurology</option>
              <option>Dental</option>
            </select>
            <input
              type="text"
              className="form-control"
              placeholder="Keyword"
            />
            <button className="btn btn-dark px-4">Search</button>
          </div>
        </div>
      </div>

      {/* Doctors */}
      <div className="row g-4">
        {doctors.map((_, i) => (
          <div key={i} className="col-lg-6">
            <div className="card border-0 shadow-sm rounded-4 h-100">
              <div className="row g-0 align-items-center">
                <div className="col-md-4">
                  <img
                    src={
                    imges
                    }
                    className="img-fluid rounded-start-4"
                    alt="doctor"
                  />
                </div>
                <div className="col-md-8">
                  <div className="card-body">
                    <h5 className="fw-bold">Doctor Name</h5>
                    <small className="text-info">Cardiology Specialist</small>
                    <p className="text-muted small mt-2">
                      Dolor lorem eos dolor duo eirmod sea. Dolor sit magna rebum
                      clita rebum dolor.
                    </p>
                    <div className="d-flex gap-2">
                      <a href="#" className="btn btn-info btn-sm rounded-circle">
                        <i className="fab fa-twitter text-white"></i>
                      </a>
                      <a href="#" className="btn btn-info btn-sm rounded-circle">
                        <i className="fab fa-facebook-f text-white"></i>
                      </a>
                      <a href="#" className="btn btn-info btn-sm rounded-circle">
                        <i className="fab fa-linkedin-in text-white"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center mt-5">
        <button className="btn btn-info text-white px-4">Load More</button>
      </div>
    </div>
  );
}
