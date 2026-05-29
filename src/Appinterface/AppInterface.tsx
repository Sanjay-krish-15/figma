import React, { useState } from "react";


const MOBILE_IMAGE = "src/Appinterface/Assets/App Screenshot.png"; 
const SLIDER_DOTS = "src/Appinterface/Assets/Slider.png";          
const RIGHT_ICON  = "src/Appinterface/Assets/Right Icon.png";       
const LEFT_ICON   = "src/Appinterface/Assets/Left Icon.png";        

export default function AppInterface() {
  const [, setActiveSlide] = useState(2); // 0-indexed, 5 dots total
  const totalSlides = 5;

  return (
    
    <div
      style={{
        width: "100%",
        height: 883,
        position: "relative",
        backgroundColor: "#fff",
        margin:"120px auto 0 auto",
        paddingLeft: 135,
        paddingRight: 135,
        boxSizing: "border-box",
      }}
    >
      
      <h2
        style={{
          position: "absolute",
          left: 375,
          top: 0,
          width: 625,
          height: 48,
          margin: 0,
          color: "#232233",
          fontFamily: "'Josefin Sans', sans-serif",
          fontSize: "31.25px",
          fontStyle: "normal",
          fontWeight: 700,
          lineHeight: "47.25px",
          textTransform: "uppercase",
          textAlign: "center",
          whiteSpace: "nowrap",
         
        }}
      >
        Checkout Our App Interface Look
      </h2>

      <p
        style={{
          position: "absolute",
          left: 375,
          top: 71,
          width: 601,
          height: 70,
          margin: 0,
          color: "#6C6C72",
          textAlign: "center",
          fontFamily: "'Josefin Sans', sans-serif",
          fontSize: "16px",
          fontStyle: "normal",
          fontWeight: 400,
          lineHeight: "24px",
        }}
      >
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit
        vitae. Est tellus vitae, nullam lobortis enim. Faucibus amet etiam tincidunt rhoncus,
        ullamcorper velit. Ullamcorper risus tempor, ac nunc libero urna, feugiat.
      </p>

      <img
        src={MOBILE_IMAGE}
        alt="App interface screens"
        style={{
          position: "absolute",
          left: 180,
          top: 141,
          width: 1066,
          height: 622,
          objectFit: "contain",
          userSelect: "none",
          pointerEvents: "none",
          marginTop: 70,
        }}
      />

      <button
        onClick={() => setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides)}
        style={{
          position: "absolute",
          left: 30,
          top: 488,
          width: 84,
          height: 84,
          padding: 0,
          border: "none",
          background: "transparent",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
        aria-label="Previous slide"
      >
        <img
          src={LEFT_ICON}
          alt="Previous"
          style={{ width: 84, height: 84, objectFit: "contain" }}
        />
      </button>

      <button
        onClick={() => setActiveSlide((prev) => (prev + 1) % totalSlides)}
        style={{
          position: "absolute",
          left: 1290,
          top: 488,
          width: 84,
          height: 84,
          padding: 0,
          border: "none",
          background: "transparent",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
        aria-label="Next slide"
      >
        <img
          src={RIGHT_ICON}
          alt="Next"
          style={{ width: 84, height: 84, objectFit: "contain" }}
        />
      </button>

      <img
        src={SLIDER_DOTS}
        alt="Slider dots"
        style={{
          position: "absolute",
          left: 630,
          top: 863,
          objectFit: "contain",
          userSelect: "none",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}
