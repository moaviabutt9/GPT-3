// import React from "react";

// const WhatIsGPT3 = () => {
//     return (
//         <section
//             className="container py-5 text-white"
//             style={{
//                 height: "650px",
//                 width: "1170px",
//                 backgroundColor: "rgba(15, 66, 121, 1)",
//                 boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.25)",
//                 borderRadius: "10px",
//                 padding: "50px",
//             }}
//         >
//             <div style={{
//                 display: "flex", alignItems: "flex-start", justifyContent: "space-between",
//             }}>
//                 {/* Left: h2 */}
//                 <h2 style={{ margin: 0 }}>What is GPT-3</h2>


//                 {/* Right: p */}
//                 <div style={{
//                     maxWidth: "650px",
//                 }}>
//                     <p
//                         style={{
//                             margin: "5px 0 0 0", // thoda gap top
//                             fontFamily: "Manrope",
//                             fontSize: "16px",
//                             fontWeight: 500,
//                             lineHeight: "25px",
//                             color: "rgba(129, 175, 221, 1)",
//                         }}
//                     >
//                         We so opinion friends me message as delight. Whole front do of plate heard oh ought.His defective nor convinced residence own. Connection has put impossible own apartments boisterous. At jointure ladyship an insisted so humanity he. Friendly bachelor entrance to on by.
//                     </p>
//                 </div>
//             </div>

//             <div className="d-flex justify-content-between align-items-center mt-3">
//                 <div style={{
//                     maxWidth: "550px",
//                     marginTop: "80px",
//                     fontSize: "34px",
//                     height: "200px",
//                     background: "linear-gradient(89.97deg, #AE67FA 1.84%, #F49867 102.67%)",
//                     WebkitBackgroundClip: "text",
//                     WebkitTextFillColor: "transparent",
//                 }}>
//                     <h1>The possibilities are beyond your imagination</h1>
//                 </div>
//                 <p className="fw-500" style={{
//                     fontSize: "16px", color: "rgba(255, 138, 113, 1)",
//                 }}>Explore The Library</p>
//             </div>


//             <div className="d-flex justify-content-between align-items-start mt-4">

//                 {/* 1 — Chatbots */}
//                 <div style={{ maxWidth: "300px" }}>
//                     <div style={{
//                         width: "40px",
//                         height: "3px",
//                         background: "linear-gradient(103deg, #AE67FA, #F49867)",
//                         marginBottom: "10px"
//                     }}></div>

//                     <h3 className="mb-3" style={{ color: "white" }}>Chatbots</h3>

//                     <p style={{ color: "rgba(129,175,221,1)" }}>
//                         We so opinion friends me message as delight. Whole front do of plate heard oh ought.
//                     </p>
//                 </div>

//                 {/* 2 — Knowledgebase */}
//                 <div style={{ maxWidth: "300px" }}>
//                     <div style={{
//                         width: "40px",
//                         height: "3px",
//                         background: "linear-gradient(103deg, #AE67FA, #F49867)",
//                         marginBottom: "10px"
//                     }}></div>

//                     <h3 className="mb-3" style={{ color: "white" }}>Knowledgebase</h3>

//                     <p style={{ color: "rgba(129,175,221,1)" }}>
//                         At jointure ladyship an insisted so humanity he. Friendly bachelor entrance to on by.
//                     </p>
//                 </div>

//                 {/* 3 — Education */}
//                 <div style={{ maxWidth: "300px" }}>
//                     <div style={{
//                         width: "40px",
//                         height: "3px",
//                         background: "linear-gradient(103deg, #AE67FA, #F49867)",
//                         marginBottom: "10px"
//                     }}></div>

//                     <h3 className="mb-3" style={{ color: "white" }}>Education</h3>

//                     <p style={{ color: "rgba(129,175,221,1)" }}>
//                         At jointure ladyship an insisted so humanity he. Friendly bachelor entrance to on by.
//                     </p>
//                 </div>

//             </div>


//         </section >

//     );
// };

// export default WhatIsGPT3;



// import React from "react";

// const WhatIsGPT3 = () => {
//     return (
//         <section
//             className="container py-5 text-white"
//             style={{
//                 backgroundColor: "rgba(15, 66, 121, 1)",
//                 boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.25)",
//                 borderRadius: "10px",
//                 padding: "50px",
//             }}
//         >
//             {/* Top Row */}
//             <div className="d-flex flex-column flex-md-row justify-content-between">
//                 <h2 className="m-0">What is GPT-3</h2>

//                 <p
//                     style={{
//                         maxWidth: "650px",
//                         margin: 0,
//                         fontFamily: "Manrope",
//                         fontSize: "16px",
//                         fontWeight: 500,
//                         lineHeight: "25px",
//                         color: "rgba(129, 175, 221, 1)",
//                     }}
//                 >
//                     We so opinion friends me message as delight. Whole front do of plate heard oh ought. His defective nor convinced residence own. Connection has put impossible own apartments boisterous. At jointure ladyship an insisted so humanity he. Friendly bachelor entrance to on by.
//                 </p>
//             </div>

//             {/* Gradient Heading Row */}
//             <div className="d-flex justify-content-between align-items-start mt-5">
//                 <h1
//                     style={{
//                         maxWidth: "500px",
//                         background: "linear-gradient(89.97deg, #AE67FA 1.84%, #F49867 102.67%)",
//                         WebkitBackgroundClip: "text",
//                         WebkitTextFillColor: "transparent",
//                         margin: 0,
//                         fontSize: "34px",
//                         lineHeight: "42px",
//                         marginBottom: "35px"
//                     }}
//                 >
//                     The possibilities are beyond your imagination
//                 </h1>

//                 <p style={{ fontSize: "16px", color: "rgba(255, 138, 113, 1)", margin: 0 }}>
//                     Explore The Library
//                 </p>
//             </div>

//             {/* 3 Boxes */}
//             <div className="d-flex flex-column flex-md-row justify-content-between mt-5">

//                 {["Chatbots", "Knowledgebase", "Education"].map((title, i) => (
//                     <div key={i} style={{ maxWidth: "300px", marginBottom: "30px" }}>
//                         <div
//                             style={{
//                                 width: "40px",
//                                 height: "3px",
//                                 background: "linear-gradient(103deg, #AE67FA, #F49867)",
//                                 marginBottom: "10px",
//                             }}
//                         ></div>

//                         <h3 className="mb-3">{title}</h3>

//                         <p style={{ color: "rgba(129,175,221,1)" }}>
//                             {i === 0
//                                 ? "We so opinion friends me message as delight. Whole front do of plate heard oh ought."
//                                 : "At jointure ladyship an insisted so humanity he. Friendly bachelor entrance to on by."}
//                         </p>
//                     </div>
//                 ))}

//             </div>
//         </section>
//     );
// };

// export default WhatIsGPT3;



import React from "react";

const WhatIsGPT3 = () => {
  return (
    <section className="what-is-gpt3 container py-5 px-md-5 text-white">
      {/* Top Row */}
      <div className="top-row d-flex flex-column flex-md-row justify-content-between">
        <h2 className="m-0">What is GPT-3</h2>
        <p className="top-text">
          We so opinion friends me message as delight. Whole front do of plate heard oh ought. His defective nor convinced residence own. Connection has put impossible own apartments boisterous. At jointure ladyship an insisted so humanity he. Friendly bachelor entrance to on by.
        </p>
      </div>

      {/* Gradient Heading Row */}
      <div className="gradient-row d-flex justify-content-between align-items-start mt-5">
        <h1 className="gradient-heading">
          The possibilities are beyond your imagination
        </h1>
        <p className="explore-text">Explore The Library</p>
      </div>

      {/* 3 Boxes */}
      <div className="boxes d-flex flex-column flex-md-row justify-content-between mt-5">
        <div className="box">
          <div className="box-line"></div>
          <h3>Chatbots</h3>
          <p>
            We so opinion friends me message as delight. Whole front do of plate heard oh ought.
          </p>
        </div>

        <div className="box">
          <div className="box-line"></div>
          <h3>Knowledgebase</h3>
          <p>
            At jointure ladyship an insisted so humanity he. Friendly bachelor entrance to on by.
          </p>
        </div>

        <div className="box">
          <div className="box-line"></div>
          <h3>Education</h3>
          <p>
            At jointure ladyship an insisted so humanity he. Friendly bachelor entrance to on by.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhatIsGPT3;
