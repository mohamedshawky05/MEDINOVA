import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import image1 from "../assets/images/team-1.jpg";
import image2 from "../assets/images/team-2.jpg";
import image3 from "../assets/images/team-3.jpg";

const doctors = [
  {
    id: 1,
    name: "Doctor Name",
    specialty: "Cardiology Specialist",
    desc: "Dolor lorem eos dolor duo eirmod sea. Dolor sit magna rebum clita rebum dolor",
    img:image1,
  },
  {
    id: 2,
    name: "Doctor Name",
    specialty: "Cardiology Specialist",
    desc: "Dolor lorem eos dolor duo eirmod sea. Dolor sit magna rebum clita rebum dolor",
    img: image2 ,
  },
  {
    id: 3,
    name: "Doctor Name",
    specialty: "Cardiology Specialist",
    desc: "Dolor lorem eos dolor duo eirmod sea. Dolor sit magna rebum clita rebum dolor",
    img:  image3 ,
  },
  {
    id: 4,
    name: "Doctor Name",
    specialty: "Cardiology Specialist",
    desc: "Dolor lorem eos dolor duo eirmod sea. Dolor sit magna rebum clita rebum dolor",
    img:  image1 ,
  },
];

export default function DoctorCardsSwiper() {
  return (
    <div className="container py-5">
      <Swiper
        modules={[Navigation]}
        spaceBetween={30}
        slidesPerView={2}
        navigation
        breakpoints={{
          0: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
        }}
      >
        {doctors.map((doc) => (
          <SwiperSlide key={doc.id}>
            <div className="card border-0 shadow rounded-4 overflow-hidden">
              <div className="row g-0">
                <div className="col-5">
                  <img
                    src={doc.img}
                    className="img-fluid h-100 object-fit-cover"
                  />
                </div>
                <div className="col-7 bg-light d-flex flex-column justify-content-between">
                  <div className="p-4">
                    <h4 className="fw-bold">{doc.name}</h4>
                    <p className="text-info fst-italic">{doc.specialty}</p>
                    <p className="text-muted small">{doc.desc}</p>
                  </div>
                  <div className="p-4 border-top">
                    <div className="d-flex gap-3">
                      <a className="btn btn-info text-white rounded-circle">
                        <i className="fab fa-twitter"></i>
                      </a>
                      <a className="btn btn-info text-white rounded-circle">
                        <i className="fab fa-facebook-f"></i>
                      </a>
                      <a className="btn btn-info text-white rounded-circle">
                        <i className="fab fa-linkedin-in"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
