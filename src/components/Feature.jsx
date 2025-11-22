import React from "react";

const Feature = () => {
    return (
        <section className="feature-section container">
            <div className="row">
                {/* LEFT TEXT BLOCK */}
                <div className="col-md-6 mb-4">
                    <h2 className="feature-title">
                        The Future is Now and You Just Need To Realize It.
                        Step into Future Today & Make it Happen.
                    </h2>

                    <p className="feature-subtext">
                        Request Early Access to Get Started
                    </p>
                </div>

                {/* RIGHT LIST */}
                <div className="col-md-3 col-6 feature-list">

                    <div className="feature-item">
                        <div className="half-line"></div>
                        <h3>Improving end distrusts instantly</h3>
                    </div>

                    <div className="feature-item">
                        <div className="half-line"></div>
                        <h3>Become the tended active</h3>
                    </div>

                    <div className="feature-item">
                        <div className="half-line"></div>
                        <h3>Message or am nothing</h3>
                    </div>

                    <div className="feature-item">
                        <div className="half-line"></div>
                        <h3>Really boy law county</h3>
                    </div>

                </div>



                {/* RIGHT PARAGRAPHS */}
                <div className="col-md-3 col-6 feature-paragraphs">
                    <p>
                        From they fine john he give of rich he. They age and draw mrs like. Improving end distrusts may instantly was household applauded.
                    </p>
                    <p>
                        Considered sympathize ten uncommonly occasional assistance sufficient not. Letter of on become he tended active enable to.
                    </p>
                    <p>
                        Led ask possible mistress relation elegance eat likewise debating. By message or am nothing amongst chiefly address.
                    </p>
                    <p>
                        Really boy law county she unable her sister. Feet you off its like like six. Among sex are leave law built now. In built table in an rapid blush.
                    </p>
                </div>

            </div>

            {/* LOWER IMAGE SECTION */}
            <div className="row align-items-end mt-5 justify-content-center text-md-start text-center">

                <div className="col-md-4 mb-4">
                    <img
                        src="Feature Image.png"
                        className="img-fluid feature-img"
                        alt=""
                    />
                </div>

                <div className="col-md-3">
                    <p className="highlight">Request Early Access to Get Started</p>

                    <h2 className="feature-title-small">
                        The possibilities are beyond your imagination
                    </h2>

                    <p className="feature-desc">
                        Yet bed any for travelling assistance indulgence unpleasing.
                        Not thoughts all exercise blessing. Indulgence way everything joy.
                    </p>

                    <p className="highlight-danger">Request Early Access to Get Started</p>
                </div>

            </div>


            <div className="register-box mx-auto">
                <p className="register-top-text">
                    Request Early Access to Get Started
                </p>

                <div className="register-row d-flex flex-column flex-md-row justify-content-between align-items-md-center">

                    <h2 className="register-heading">
                        Register today & start exploring the endless possibilities.
                    </h2>

                    <button className="register-btn">
                        Get Started
                    </button>
                </div>
            </div>
        </section>
    );
}

export default Feature;



