

const BG_IMAGE    = "src/Howtousetheapp/Assets/Background Image.png"; 
const VIDEO_IMAGE = "src/Howtousetheapp/Assets/Video.png";           

export default function HowToUseApp() {
  return (
   
    <div
      style={{ width: "100%", height: 682, position: "relative",  backgroundColor: "#fff" }}
    >
      
      <img
        src={BG_IMAGE}
        alt=""
        aria-hidden
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: "100%",
          height: 477,
          objectFit: "cover",
          objectPosition: "center",
          pointerEvents: "none",
          userSelect: "none",
        }}
      />

      <h2
        style={{
          position: "absolute",
          left: 445,
          top: 162,
          width: 547,
          height: 48,
          margin: 0,
          color: "#FFFFFF",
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
        How To Use The App Perfectly
      </h2>

      <p
        style={{
          position: "absolute",
          left: 418,
          top: 233,
          width: 601,
          height: 70,
          margin: 0,
          color: "#FFFFFF",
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

      <div
        style={{
          position: "absolute",
          left: 334,
          top: 363,
          width: 770,
          height: 319,
          borderRadius: 12,
          boxShadow: "0 20px 60px rgba(0,0,0,0.18)",
        }}
      >
        <img
          src={VIDEO_IMAGE}
          alt="How to use the app"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />

        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0,0,0,0.08)",
          }}
        />
      </div>
    </div>
  );
}
