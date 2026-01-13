import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import image1 from '../assets/images/price-1.jpg';
import image2 from '../assets/images/price-2.jpg';
import image3 from '../assets/images/price-3.jpg';

export default function BlogSection() {
  const blogs = [
    {
      img: image1,
      title: "Dolor clita vero elitr sea stet dolor justo diam",
      desc: "Dolor lorem eos dolor duo et eirmod sea. Dolor sit magna rebum clita rebum dolor stet amet justo",
    },
    {
      img: image2,
      title: "Dolor clita vero elitr sea stet dolor justo diam",
      desc: "Dolor lorem eos dolor duo et eirmod sea. Dolor sit magna rebum clita rebum dolor stet amet justo",
    },
    {
      img: image3,
      title: "Dolor clita vero elitr sea stet dolor justo diam",
      desc: "Dolor lorem eos dolor duo et eirmod sea. Dolor sit magna rebum clita rebum dolor stet amet justo",
    },
        {
      img: image1,
      title: "Dolor clita vero elitr sea stet dolor justo diam",
      desc: "Dolor lorem eos dolor duo et eirmod sea. Dolor sit magna rebum clita rebum dolor stet amet justo",
    },
    {
      img: image2,
      title: "Dolor clita vero elitr sea stet dolor justo diam",
      desc: "Dolor lorem eos dolor duo et eirmod sea. Dolor sit magna rebum clita rebum dolor stet amet justo",
    },
    {
      img: image3,
      title: "Dolor clita vero elitr sea stet dolor justo diam",
      desc: "Dolor lorem eos dolor duo et eirmod sea. Dolor sit magna rebum clita rebum dolor stet amet justo",
    },    {
      img: image1,
      title: "Dolor clita vero elitr sea stet dolor justo diam",
      desc: "Dolor lorem eos dolor duo et eirmod sea. Dolor sit magna rebum clita rebum dolor stet amet justo",
    },
    {
      img: image2,
      title: "Dolor clita vero elitr sea stet dolor justo diam",
      desc: "Dolor lorem eos dolor duo et eirmod sea. Dolor sit magna rebum clita rebum dolor stet amet justo",
    },
    {
      img: image3,
      title: "Dolor clita vero elitr sea stet dolor justo diam",
      desc: "Dolor lorem eos dolor duo et eirmod sea. Dolor sit magna rebum clita rebum dolor stet amet justo",
    },
  ];

  return (
    <section className="container py-5 mt-5">
      <div className="text-center mb-5">
        <span className="text-primary fw-bold">BLOG POST</span>
        <h2 className="fw-bold mt-2">Our Latest Medical Blog Posts</h2>
      </div>

      <div className="row g-4">
        {blogs.map((blog, index) => (
          <div className="col-md-4" key={index}>
            <div className="card h-100 shadow-sm border-0 rounded-4">
              <img src={blog.img} className="card-img-top" alt="blog" />
              <div className="card-body">
                <h5 className="fw-bold">{blog.title}</h5>
                <p className="text-muted small">{blog.desc}</p>
              </div>
              <div className="card-footer bg-white border-0 d-flex justify-content-between align-items-center">
                <div className="d-flex align-items-center gap-2">
                  <img
                    src="https://i.pravatar.cc/40"
                    className="rounded-circle"
                    alt="author"
                  />
                  <small>John Doe</small>
                </div>
                <div className="text-muted small d-flex gap-3">
                  <span><i className="fa fa-eye text-primary"></i> 12345</span>
                  <span><i className="fa fa-comment text-primary"></i> 123</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
