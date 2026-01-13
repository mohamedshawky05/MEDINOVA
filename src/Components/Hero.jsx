import image from '../assets/images/b-r1.png';
export default function Hero() {
  return (
    <section className="hero-section d-flex align-items-center">
      <div className="container">
        <div className="row align-items-center">
          
          <div className="col-md-6 text-white">
            <h6 className="text-info">WELCOME TO MEDINOVA</h6>
            <h1 className="display-4 fw-bold">
              Best Healthcare Solution <br /> In Your City
            </h1>

            <div className="mt-4">
              <button className="btn btn-light me-3">
                Find Doctor
              </button>
              <button className="btn btn-outline-light">
                Appointment
              </button>
            </div>
          </div>

          <div className="col-md-6 text-center">
            <img
              src={image}
              alt="Doctor"
              className="img-fluid rounded"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
