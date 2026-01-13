import React, { useState } from "react";
import image from "../assets/images/price-2.jpg";
import imageuser from "../assets/images/user.jpg"
export default function BlogDetails() {
  const [mode, setMode] = useState("light");
  const toggleMode = () => setMode(mode === "light" ? "dark" : "light");

  const darkClass = mode === "dark" ? "bg-dark text-light" : "";

  return (
    <div className={`container my-5 ${darkClass} p-4 rounded-4`}>
      {/* Dark Mode Toggle */}
      <div className="d-flex justify-content-end mb-3">
        <button onClick={toggleMode} className="btn btn-outline-secondary">
          <i className={`fa ${mode === "light" ? "fa-moon" : "fa-sun"}`}></i>
        </button>
      </div>

      <div className="row g-4">
        {/* Main Content */}
        <div className="col-lg-8">
          <div className={`card border-0 shadow-sm rounded-4 ${darkClass}`}>
            <img
              src={image}
              className="card-img-top rounded-top-4"
              alt="blog"
            />
            <div className="card-body p-4">
              <h2 className="fw-bold mb-3">Diam dolor est labore duo ipsum clita sed et lorem tempor sanctus lorem kasd duo</h2>
              <p className="text-muted">
               Sadipscing labore amet rebum est et justo gubergren. Et eirmod ipsum sit diam ut magna lorem. Nonumy vero labore lorem sanctus rebum et lorem magna kasd, stet amet magna accusam consetetur eirmod. Kasd accusam sit ipsum sadipscing et at at sanctus et. Ipsum sit gubergren dolores et, consetetur justo invidunt at et aliquyam ut et vero clita. Diam sea sea no sed dolores diam nonumy, gubergren sit stet no diam kasd vero.
              </p>
              <p className="text-muted">
             Voluptua est takimata stet invidunt sed rebum nonumy stet, clita aliquyam dolores vero stet consetetur elitr takimata rebum sanctus. Sit sed accusam stet sit nonumy kasd diam dolores, sanctus lorem kasd duo dolor dolor vero sit et. Labore ipsum duo sanctus amet eos et. Consetetur no sed et aliquyam ipsum justo et, clita lorem sit vero amet amet est dolor elitr, stet et no diam sit. Dolor erat justo dolore sit invidunt.
              </p>
              <p className="text-muted">
               Diam dolor est labore duo invidunt ipsum clita et, sed et lorem voluptua tempor invidunt at est sanctus sanctus. Clita dolores sit kasd diam takimata justo diam lorem sed. Magna amet sed rebum eos. Clita no magna no dolor erat diam tempor rebum consetetur, sanctus labore sed nonumy diam lorem amet eirmod. No at tempor sea diam kasd, takimata ea nonumy elitr sadipscing gubergren erat. Gubergren at lorem invidunt sadipscing rebum sit amet ut ut, voluptua diam dolores at sadipscing stet. Clita dolor amet dolor ipsum vero ea ea eos.
              </p>
            </div>
          </div>

          {/* Author Info */}
          <div className={`card border-0 shadow-sm rounded-4 p-3 mb-4 ${darkClass}`}>
            <div className="d-flex align-items-center justify-content-between">
              <div className="d-flex align-items-center gap-3">
                <img src={imageuser} className="rounded-circle" alt="author" />
                <strong>John Doe</strong>
              </div>
              <div className="d-flex gap-4 text-muted small">
                <span><i className="fa fa-eye me-1"></i>12345</span>
                <span><i className="fa fa-comment me-1"></i>123</span>
              </div>
            </div>
          </div>

          {/* Comments Section */}
          <div className="mb-5">
            <h4 className="fw-bold mb-4">3 Comments</h4>
            {[1, 2, 3].map((c) => (
              <div key={c} className="d-flex mb-4">
                <img
                  src={imageuser} 
                  className="rounded-circle me-3"
                  alt="user"
                />
                <div>
                  <h6 className="mb-1 fw-bold">
                    John Doe <small className="text-muted">01 Jan 2045</small>
                  </h6>
                  <p className="text-muted small">
                    نص التعليق الخاص بالمستخدم.
                  </p>
                  <button className="btn btn-sm btn-outline-primary">Reply</button>
                </div>
              </div>
            ))}

            {/* Leave Comment */}
            <div className={`card border-0 shadow-sm rounded-4 p-4 ${darkClass}`}>
              <h5 className="fw-bold mb-3">Leave a Comment</h5>
              <div className="row g-3">
                <div className="col-md-6">
                  <input type="text" className={`form-control ${darkClass} border-0`} placeholder="Your Name" />
                </div>
                <div className="col-md-6">
                  <input type="email" className={`form-control ${darkClass} border-0`} placeholder="Your Email" />
                </div>
                <div className="col-12">
                  <input type="text" className={`form-control ${darkClass} border-0`} placeholder="Website" />
                </div>
                <div className="col-12">
                  <textarea
                    rows="4"
                    className={`form-control ${darkClass} border-0`}
                    placeholder="Comment"
                  ></textarea>
                </div>
                <div className="col-12">
                  <button className="btn btn-primary w-100">Leave Your Comment</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="col-lg-4">
          {/* Search */}
          <div className={`card border-0 shadow-sm rounded-4 mb-4 p-3 ${darkClass}`}>
            <div className="input-group">
              <input type="text" className={`form-control ${darkClass} border-0`} placeholder="Keyword" />
              <button className="btn btn-primary"><i className="fa fa-search"></i></button>
            </div>
          </div>

          {/* Categories */}
          <div className={`card border-0 shadow-sm rounded-4 mb-4 p-3 ${darkClass}`}>
            <h5 className="fw-bold mb-3">Categories</h5>
            <ul className="list-group list-group-flush">
              {["Web Design", "Web Development", "SEO", "Email Marketing"].map((cat, i) => (
                <li key={i} className="list-group-item d-flex justify-content-between align-items-center">
                  {cat} <i className="fa fa-angle-right"></i>
                </li>
              ))}
            </ul>
          </div>

          {/* Recent Posts */}
          <div className={`card border-0 shadow-sm rounded-4 mb-4 p-3 ${darkClass}`}>
            <h5 className="fw-bold mb-3">Recent Posts</h5>
            {[1,2,3].map((post) => (
              <div key={post} className="d-flex align-items-center mb-3 border-bottom pb-2">
                <img src={imageuser}  alt="post" className="rounded-3 me-3" />
                <p className="mb-0 small fw-semibold">Title {post}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
