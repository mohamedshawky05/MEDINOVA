import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

export default function FindDoctorHero() {
  return (
    <section className="find-doctor-hero d-flex align-items-center text-center">
      <div className="container">
        <span className="badge mb-3">FIND A DOCTOR</span>
        <h1 className="fw-bold mb-4">
          Find A Healthcare <br /> Professionals
        </h1>
        <p className="lead mb-5">
          Duo ipsum erat stet dolor sea ut nonumy tempor. Tempor duo
          lorem eos sit sed ipsum takimata ipsum sit est. Ipsum ea
          voluptua ipsum sit justo
        </p>

        <div className="search-box mx-auto">
          <div className="row g-0">
            <div className="col-md-4">
              <select className="form-select rounded-0 rounded-start">
                <option>Department</option>
                <option>Cardiology</option>
                <option>Neurology</option>
                <option>Orthopedics</option>
              </select>
            </div>
            <div className="col-md-5">
              <input
                type="text"
                className="form-control rounded-0"
                placeholder="Keyword"
              />
            </div>
            <div className="col-md-3">
              <button className="btn btn-dark w-100 h-100 rounded-0 rounded-end">
                Search
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

