import image from "../assets/images/price-4.jpg";
export default function About() {
  return (
    <section className="about-section py-5">
      <div className="container">
        <div className="row align-items-center">
          {/* Image */}
          <div className="col-lg-6 mb-4 mb-lg-0">
            <img
              src={image}
              alt="Medical Care"
              className="img-fluid rounded-4 shadow"
            />
          </div>

          {/* Content */}
          <div className="col-lg-6">
            <h6 className="text-info fw-bold">ABOUT US</h6>
            <h2 className="fw-bold mb-4">
              Best Medical Care For Yourself <br /> and Your Family
            </h2>

            <p className="text-muted">
              Tempor erat elitr at rebum at clita aliquyam consetetur. Diam
              dolor diam ipsum et, tempor sit consetetur sit. Aliquyam diam amet
              diam et eos sadipscing labore.
            </p>

            {/* Features */}
            <div className="row mt-4 text-center">
              <div className="col-6 col-md-3 mb-3">
                <div className="about-icon">
                  <i className="fas fa-user-md"></i>
                  <h6 className="mt-3 mb-0 fw-bold">Qualified</h6>
                  <small className="text-info">Doctors</small>
                </div>
              </div>

              <div className="col-6 col-md-3 mb-3">
                <div className="about-icon">
                  <i className="fas fa-procedures"></i>
                  <h6 className="mt-3 mb-0 fw-bold">Emergency</h6>
                  <small className="text-info">Services</small>
                </div>
              </div>

              <div className="col-6 col-md-3 mb-3">
                <div className="about-icon">
                  <i className="fas fa-microscope"></i>
                  <h6 className="mt-3 mb-0 fw-bold">Accurate</h6>
                  <small className="text-info">Testing</small>
                </div>
              </div>

              <div className="col-6 col-md-3 mb-3">
                <div className="about-icon">
                  <i className="fas fa-ambulance"></i>
                  <h6 className="mt-3 mb-0 fw-bold">Free</h6>
                  <small className="text-info">Ambulance</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
