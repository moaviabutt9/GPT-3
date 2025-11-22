import React from "react";

const Footer = () => {
  return (
    <footer className="mt-5">
      {/* Center heading + button */}
      <div className="text-center mb-5" style={{ maxWidth: "460px", margin: "0 auto"}}>
        <h1>
          Do you want to step in to the future before others
        </h1>
        <button>
          Request Early Access
        </button>
      </div>

      {/* Footer info columns */}
      <div className="container">
        <div className="row text-start text-md-center">

          {/* Logo + address */}
          <div className="col-12 col-md-3 mb-4">
            <img src="\GPT-3.png" alt="Logo" className="mb-4" style={{ height: "25px" }} />
            <p className="fs-6" style={{ fontFamily: "Gilroy-Medium" }}>
              Crechterwoord K12 182 DK<br />Alknjkcb, All Rights Reserved
            </p>
          </div>

          {/* Links */}
          <div className="col-6 col-md-3 mb-4">
            <h5 className="mb-4 fw-bold">Links</h5>
            <ul className="list-unstyled">
              <li className="mb-3">Overons</li>
              <li className="mb-3">Social Media</li>
              <li className="mb-3">Counters</li>
              <li className="mb-3">Contact</li>
            </ul>
          </div>

          {/* Company */}
          <div className="col-6 col-md-3 mb-4">
            <h5 className="mb-4 fw-bold">Company</h5>
            <ul className="list-unstyled">
              <li className="mb-3">Terms & Conditions</li>
              <li className="mb-3">Privacy Policy</li>
              <li className="mb-3">Contact</li>
            </ul>
          </div>

          {/* Get in touch */}
          <div className="col-12 col-md-3 mb-4">
            <h5 className="mb-4 fw-bold">Get in touch</h5>
            <ul className="list-unstyled">
              <li className="mb-3">Crechterwoord K12<br />182 DK Alknjkcb</li>
              <li className="mb-3">085-132567</li>
              <li className="mb-3">info@payme.net</li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom copyright */}
      <div className="text-center mt-4">
        <p>© 2024 GPT-3. All rights reserved.</p>
      </div>

    </footer>
  );
}

export default Footer;


