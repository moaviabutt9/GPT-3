import React from "react";

const Header = () => {
  return (
    <>
      <section className="header-section container py-5 d-flex flex-column flex-md-row align-items-center justify-content-between">
        {/* LEFT */}
        <div className="header-left text-light">
          <h1 className="header-title">
            Let’s Build Something amazing with GPT-3 OpenAI
          </h1>
          <p className="header-text">
            Yet bed any for travelling assistance indulgence unpleasing. Not thoughts all exercise blessing. Indulgence way everything joy alteration boisterous the attachment. Party we years to order allow asked of.
          </p>

          {/* Input + Button */}
          <div className="d-flex flex-column flex-sm-row gap-2">
            <input
              type="text"
              className="form-control"
              placeholder="Your Email Address"
            />
            <button className="btn btn-warning px-3 py-3 text-light text-nowrap">Get Started</button>
          </div>
        </div>

        {/* RIGHT */}
        <div className="header-right mt-4 mt-md-0">
          <img
            src="/Header Illustration.png"
            className="img-fluid"
            alt="Illustration"
          />
        </div>
      </section>

      {/* Logos */}
      <div className="companies-logos d-flex justify-content-center align-items-center py-5">
        <img src="/Comapnies Logo.png" alt="Companies Logo" className="img-fluid" />
      </div>
    </>
  );
};

export default Header;

