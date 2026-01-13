export default function Appointment() {
  return (
    <section className="appointment-section py-5">
      <div className="container">
        <div className="row align-items-center">

          {/* Left Content */}
          <div className="col-lg-6 text-white mb-5 mb-lg-0">
            <h6 className="fw-bold text-uppercase border-bottom d-inline-block pb-1">
              Appointment
            </h6>

            <h2 className="display-5 fw-bold mt-3">
              Make An Appointment For <br /> Your Family
            </h2>

            <p className="mt-4">
              Firmod sed tempor lorem ut dolores. Aliquyam sit sadipscing kasd
              ipsum. Dolor ea et dolore et at sea ea at dolor, justo ipsum duo
              rebum sea invidunt voluptua.
            </p>

            <div className="mt-4">
              <button className="btn btn-dark rounded-pill px-4 me-3">
                Find Doctor
              </button>
              <button className="btn btn-outline-light rounded-pill px-4">
                Read More
              </button>
            </div>
          </div>

          {/* Right Form */}
          <div className="col-lg-6">
            <div className="appointment-form bg-white p-4 p-md-5 rounded-4 shadow">
              <h3 className="text-center fw-bold mb-4">
                Book An Appointment
              </h3>

              <form>
                <div className="row g-3">

                  <div className="col-md-6">
                    <select className="form-control form-select">
                      <option>Choose Department</option>
                      <option>Cardiology</option>
                      <option>Neurology</option>
                      <option>Dental</option>
                    </select>
                  </div>

                  <div className="col-md-6">
                    <select className="form-control form-select">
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
                    <button
                      type="submit"
                      className="btn btn-info text-white w-100 py-3 rounded-pill fw-bold"
                    >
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
}
