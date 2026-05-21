import React from "react";

const PHONE_IMAGE = "src/Aboutsection/Assets/android-smartphone.png"; 
const TICK_ICON   = "src/Aboutsection/Assets/tick-icon.png"; 
const ELLIP_IMG ="src/Aboutsection/Assets/Ellipse 4.png";  

const features = [
  {
    id: 1,
    title: "CREATIVE DESIGN",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit vitae. Est tellus vitae, nullam lobortis enim. Faucibus amet etiam tincidunt rhoncus, ullamcorper velit.",
    boxTop: 196,
  },
  {
    id: 2,
    title: "EASY TO USE",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit vitae. Est tellus vitae, nullam lobortis enim. Faucibus amet etiam tincidunt rhoncus, ullamcorper velit.",
    boxTop: 396,
  },
  {
    id: 3,
    title: "BEST USER EXPERIENCE",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit vitae. Est tellus vitae, nullam lobortis enim. Faucibus amet etiam tincidunt rhoncus, ullamcorper velit.",
    boxTop: 596,
  },
];

export default function AboutOurApp() {
  return (

    <div
      style={{
        width: "100%",
        backgroundColor: "#fff",
        display: "flex",
        justifyContent: "center",
        padding: "0 135px 0 161px",
        boxSizing: "border-box",
      }}
    >
  
      <div
        style={{
          width: 1144,
          height: 774,
          position: "relative",
          border: "1px solid white",
          borderRadius: 4,
          backgroundColor: "#fff",
          flexShrink: 0,
          margin: "100px 0",
        }}
      >

        <h2
          style={{
            position: "absolute",
            left: 426,
            top: 0,
            width: 265,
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
          About Our App
        </h2>

        <p
          style={{
            position: "absolute",
            left: 258,
            top: 66,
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
          src={ELLIP_IMG}
          alt="ellipse img"
          style={{
            position: "absolute",
            left: 74,
            top: 673,
            width: 212,
            height: 71,
            objectFit: "contain",
            userSelect: "none",
            pointerEvents: "none",
          }}
        />

        <img
          src={PHONE_IMAGE}
          alt="App screenshot"
          style={{
            position: "absolute",
            left: 0,
            top: 196,
            width: 386,
            height: 526,
            objectFit: "contain",
            userSelect: "none",
            pointerEvents: "none",
          }}
        />
    

        {features.map((feature) => (
          <div
            key={feature.id}
            style={{
              position: "absolute",
              left: 574,
              top: feature.boxTop,
              width: 570,
              height: 160,
              backgroundColor: "#FFFFFF",
              borderRadius: 8,
              border: "1px solid #E8E8EE",
              boxSizing: "border-box",
            }}
          >
        
            <div
              style={{
                position: "absolute",
                left: 18,   
                top: 30,   
                display: "flex",
                flexDirection: "column",
                gap: 0,
              }}
            >
    
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  marginBottom: 8,
                }}
              >
           
                <img
                  src={TICK_ICON}
                  alt="check"
                  style={{
                    width: 24,
                    height: 24,
                    objectFit: "contain",
                    flexShrink: 0,
                  }}
                />

               
                <span
                  style={{
                    color: "#232233",
                    fontFamily: "'Josefin Sans', sans-serif",
                    fontSize: "20px",
                    fontStyle: "normal",
                    fontWeight: 600,
                    lineHeight: "30px",
                    textTransform: "uppercase",
                    whiteSpace: "nowrap",
                  }}
                >
                  {feature.title}
                </span>
              </div>
  
              <p
                style={{
                  margin: 0,
                  marginLeft: 42, 
                  width: 490,
                  color: "#6C6C72",
                  fontFamily: "'Josefin Sans', sans-serif",
                  fontSize: "16px",
                  fontStyle: "normal",
                  fontWeight: 400,
                  lineHeight: "24px",
                }}
              >
                {feature.text}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
