import React from "react";
import "./Appointment.css";

const Appointment = () => {
  return (
    <section className="appointment-section py-5 mt-5 bg-white" >
      <div className="container">
        <div className="row align-items-center g-5">
          
          {/* Left Content */}
          <div className="col-lg-6">
            <span className="section-tag">APPOINTMENT</span>
            <h2 className="section-title">
              Make An Appointment For <br /> Your Family
            </h2>
            <p className="section-desc">
              Eirmod sed tempor lorem ut dolores. Aliquyam sit sadipscing kasd
              ipsum. Dolor ea et dolore et at sea ea at dolor, justo ipsum duo
              rebum sea invidunt voluptua.
            </p>

            <div className="d-flex gap-3 mt-4">
              <button className="btn btn-primary-custom">
                <i className="fa-solid fa-user-doctor me-2"></i>
                Find Doctor
              </button>
              <button className="btn btn-outline-custom">
                Read More
              </button>
            </div>
          </div>

          {/* Right Form */}
          <div className="col-lg-6">
            <div className="appointment-box">
              <h3 className="text-center mb-4">Book An Appointment</h3>

              <form>
                <div className="row g-3">
                  <div className="col-md-6">
                    <select className="form-control">
                      <option>Choose Department</option>
                      <option>Cardiology</option>
                      <option>Neurology</option>
                      <option>Dental</option>
                    </select>
                  </div>

                  <div className="col-md-6">
                    <select className="form-control">
                      <option>Select Doctor</option>
                      <option>Dr. Ahmed</option>
                      <option>Dr. Sara</option>
                    </select>
                  </div>

                  <div className="col-md-6">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Your Name"
                    />
                  </div>

                  <div className="col-md-6">
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Your Email"
                    />
                  </div>

                  <div className="col-md-6">
                    <input type="date" className="form-control" />
                  </div>

                  <div className="col-md-6">
                    <input type="time" className="form-control" />
                  </div>

                  <div className="col-12">
                    <button type="submit" className="btn btn-submit w-100">
                      Make An Appointment
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Appointment;
