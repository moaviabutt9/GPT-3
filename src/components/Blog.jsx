import React from "react";


const BlogSection = () => {
  return (
    <section className="blog-section">
      <div className="container">

        {/* Heading */}
        <h1 className="blog-heading">
          A lot is happening,<br />We are blogging about it.
        </h1>

        <div className="row mt-5 gx-4 gy-4">

          {/* LEFT BIG CARD */}
          <div className="col-md-6">
            <div className="blog-card big-card">
              <img src="\main-image-card.png" alt="" className="blog-img" />
              <div className="blog-content">
                <p className="date">Sep 26, 2021</p>
                <h3>GPT-3 and Open AI is the future. Let us explore how it is?</h3>
                <a href="#">Read Full Article</a>
              </div>
            </div>
          </div>

          {/* RIGHT SMALL CARDS */}
          <div className="col-md-6">
            <div className="row gx-4 gy-4">

              <div className="col-6">
                <div className="blog-card small-card">
                  <img src="\imge1.png" alt="" className="blog-img" />
                  <div className="blog-content">
                    <p className="date">Sep 26, 2021</p>
                    <h4>GPT-3 and Open AI is the future. Let us explore how it is?</h4>
                    <a href="#">Read Full Article</a>
                  </div>
                </div>
              </div>

              <div className="col-6">
                <div className="blog-card small-card">
                  <img src="\image2.png" alt="" className="blog-img" />
                  <div className="blog-content">
                    <p className="date">Sep 26, 2021</p>
                    <h4>GPT-3 and Open AI is the future. Let us explore how it is?</h4>
                    <a href="#">Read Full Article</a>
                  </div>
                </div>
              </div>

              <div className="col-6">
                <div className="blog-card small-card">
                  <img src="\image3.png" alt="" className="blog-img" />
                  <div className="blog-content">
                    <p className="date">Sep 26, 2021</p>
                    <h4>GPT-3 and Open AI is the future. Let us explore how it is?</h4>
                    <a href="#">Read Full Article</a>
                  </div>
                </div>
              </div>

              <div className="col-6">
                <div className="blog-card small-card">
                  <img src="\image4.png" alt="" className="blog-img" />
                  <div className="blog-content">
                    <p className="date">Sep 26, 2021</p>
                    <h4>GPT-3 and Open AI is the future. Let us explore how it is?</h4>
                    <a href="#">Read Full Article</a>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default BlogSection;










