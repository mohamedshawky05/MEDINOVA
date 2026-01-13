import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "bootstrap/dist/css/bootstrap.min.css";
import image1 from '../assets/images/testimonial-1.jpg'
import image2 from '../assets/images/testimonial-2.jpg'
import image3 from '../assets/images/testimonial-3.jpg'

const testimonials = [
  {
    id: 1,
    name: "Patient Name",
    job: "Profession",
    text: "Dolores sed duo clita tempor justo dolor et stet lorem kasd labore dolore lorem ipsum. At lorem lorem magna ut et, nonumy et labore et tempor diam tempor erat. Erat dolor rebum sit ipsum.",
    img: image1,
  },
  {
    id: 2,
    name: "Patient Name",
    job: "Profession",
    text: "Dolores sed duo clita tempor justo dolor et stet lorem kasd labore dolore lorem ipsum. At lorem lorem magna ut et, nonumy et labore et tempor diam tempor erat. Erat dolor rebum sit ipsum.",
    img: image2,
  },
  {
    id: 3,
    name: "Patient Name",
    job: "Profession",
    text: "Dolores sed duo clita tempor justo dolor et stet lorem kasd labore dolore lorem ipsum. At lorem lorem magna ut et, nonumy et labore et tempor diam tempor erat. Erat dolor rebum sit ipsum.",
    img: image3,
  },
];

export default function TestimonialSwiper() {
  return (
    <section className="py-5 text-center">
      <div className="container">
        <span className="text-info fw-semibold">TESTIMONIAL</span>
        <h2 className="fw-bold my-3">
          Patients Say About <br /> Our Services
        </h2>

        <Swiper
          modules={[Pagination, Autoplay]}
          slidesPerView={1}
          loop
          autoplay={{ delay: 4000 }}
          pagination={{ clickable: true }}
          className="testimonial-swiper"
        >
          {testimonials.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="mx-auto" style={{ maxWidth: "750px" }}>
                <div className="position-relative d-inline-block mb-4">
                  <img
                    src={item.img}
                    className="rounded-circle"
                    width="120"
                    height="120"
                  />
                  <span className="quote-icon">❝</span>
                </div>

                <p className="text-muted fs-5 mb-4">{item.text}</p>
                <hr className="w-25 mx-auto" />
                <h5 className="fw-bold mt-3">{item.name}</h5>
                <p className="text-info">{item.job}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

