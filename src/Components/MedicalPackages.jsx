import { useState } from "react";

export default function MedicalPackages() {
  const cards = [
    { title: "Health Checkup", price: 99 },
    { title: "Dental Care", price: 149 },
    { title: "Operation & Surgery", price: 199 },
    { title: "Cardiology Care", price: 129 },
    { title: "Neurology Care", price: 179 },
    { title: "Orthopedic Care", price: 159 },
    { title: "Eye Care", price: 89 },
    { title: "Children Care", price: 109 },
    { title: "Emergency Care", price: 199 },
  ];

  const [index, setIndex] = useState(0);
  const visibleCards = 3;

  const next = () => {
    if (index < cards.length - visibleCards) {
      setIndex(index + 1);
    }
  };

  const prev = () => {
    if (index > 0) {
      setIndex(index - 1);
    }
  };

  return (
    <section className="packages-section py-5">
      <div className="container text-center">

        {/* Title */}
        <h6 className="text-info fw-bold">MEDICAL PACKAGES</h6>
        <h2 className="fw-bold mb-5">Awesome Medical Programs</h2>

        {/* Cards */}
        <div className="row justify-content-center g-4">
          {cards.slice(index, index + visibleCards).map((card, i) => (
            <div className="col-md-4" key={i}>
              <div className="package-card">
                <div className="package-header">
                  <h5>{card.title}</h5>
                  <h2>${card.price}<small>/Year</small></h2>
                </div>

                <ul className="list-unstyled my-4">
                  <li>Emergency Medical Treatment</li>
                  <li>Highly Experienced Doctors</li>
                  <li>Highest Success Rate</li>
                  <li>Telephone Service</li>
                </ul>

                <button className="btn btn-info text-white rounded-pill px-4">
                  Apply Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Buttons */}
        <div className="mt-4 d-flex justify-content-center gap-3">
          <button className="nav-btn" onClick={prev}>
            <i className="fas fa-arrow-left"></i>
          </button>
          <button className="nav-btn" onClick={next}>
            <i className="fas fa-arrow-right"></i>
          </button>
        </div>

      </div>
    </section>
  );
}
