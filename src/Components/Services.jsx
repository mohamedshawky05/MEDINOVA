export default function Services() {
  const services = [
    {
      icon: "fa-user-md",
      title: "Emergency Care",
      desc: "Kasd dolor no lorem nonumy sit labore tempor at justo rebum rebum stet, justo elitr dolor amet sit"
    },
    {
      icon: "fa-procedures",
      title: "Operation & Surgery",
      desc: "Kasd dolor no lorem nonumy sit labore tempor at justo rebum rebum stet, justo elitr dolor amet sit"
    },
    {
      icon: "fa-stethoscope",
      title: "Outdoor Checkup",
      desc: "Kasd dolor no lorem nonumy sit labore tempor at justo rebum rebum stet, justo elitr dolor amet sit"
    },
    {
      icon: "fa-user-md",
      title: "Emergency Care",
      desc: "Kasd dolor no lorem nonumy sit labore tempor at justo rebum rebum stet, justo elitr dolor amet sit"
    },
    {
      icon: "fa-procedures",
      title: "Operation & Surgery",
      desc: "Kasd dolor no lorem nonumy sit labore tempor at justo rebum rebum stet, justo elitr dolor amet sit"
    },
    {
      icon: "fa-stethoscope",
      title: "Outdoor Checkup",
      desc: "Kasd dolor no lorem nonumy sit labore tempor at justo rebum rebum stet, justo elitr dolor amet sit"
    }
  ];

  return (
    <section className="services-section py-5">
      <div className="container">

        {/* Section Title */}
        <div className="text-center mb-5">
          <h6 className="text-info fw-bold">SERVICES</h6>
          <h2 className="fw-bold display-6">
            Excellent Medical <br /> Services
          </h2>
        </div>

        {/* Services Cards */}
        <div className="row g-4">
          {services.map((service, index) => (
            <div className="col-md-4" key={index}>
              <div className="service-card text-center h-100">
                <div className="service-icon mx-auto">
                  <i className={`fas ${service.icon}`}></i>
                </div>

                <h5 className="fw-bold mt-4">{service.title}</h5>
                <p className="text-muted mt-3">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
