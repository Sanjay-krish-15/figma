import React from "react";

const BG_IMAGE     = "src/Appfeatures/Assets/Background Image.png";   
const MOBILE_IMAGE = "src/Appfeatures/Assets/App.png";     


const ICON_CHAT    = "src/Appfeatures/Assets/comment.png";          
const ICON_ISO     = "src/Appfeatures/Assets/cell-phone.png";           
const ICON_RETINA  = "src/Appfeatures/Assets/eye-scanner 1.png";        
const ICON_SUPPORT = "src/Appfeatures/Assets/male-telemarketer.png";       
const ICON_UI      = "src/Appfeatures/Assets/vector.png";            
const ICON_UNLIMIT = "src/Appfeatures/Assets/browser.png";    

const features = [
  {
    id: 1,
    icon: ICON_CHAT,
    title: "FULL FREE CHAT",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    style: { left: 571, top: 316, width: 297, height: 171 },
    align: "center" as const,
  },
  {
    id: 2,
    icon: ICON_ISO,
    title: "ISO & ANDROID VERSION",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    style: { left: 957, top: 609, width: 297, height: 171 },
    align: "left" as const,
  },
  {
    id: 3,
    icon: ICON_RETINA,
    title: "RETINA READY GRAPHICS",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    style: { left: 966, top: 1122, width: 297, height: 177 },
    align: "left" as const,
  },
  {
    id: 4,
    icon: ICON_SUPPORT,
    title: "24/7 SUPPORT BY REAL PEOPLE",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    style: { left: 560, top: 1419, width: 297, height: 171 },
    align: "center" as const,
  },
  {
    id: 5,
    icon: ICON_UI,
    title: "AWESOME UI DESIGN",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    style: { left: 175, top: 1125, width: 297, height: 171 },
    align: "right" as const,
  },
  {
    id: 6,
    icon: ICON_UNLIMIT,
    title: "UNLIMITED FEATURES",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    style: { left: 175, top: 607, width: 297, height: 171 },
    align: "right" as const,
  },
];

function FeatureBox({
  icon,
  title,
  text,
  boxStyle,
  align,
}: {
  icon: string;
  title: string;
  text: string;
  boxStyle: React.CSSProperties;
  align: "left" | "center" | "right";
}) {
  const isRight = align === "right";
  const isCenter = align === "center";

  return (
    <div
      style={{
        position: "absolute",
        ...boxStyle,
        display: "flex",
        flexDirection: "column",
        alignItems: isCenter ? "center" : isRight ? "flex-end" : "flex-start",
        justifyContent: "flex-start",
        gap: 10,
      }}
    >

      <img
        src={icon}
        alt={title}
        style={{
          width: 50,
          height: 50,
          objectFit: "contain",
        }}
      />

   
      <div
        style={{
          width: "100%",
          color: "#FFFFFF",
          fontFamily: "'Josefin Sans', sans-serif",
          fontSize: "14px",
          fontWeight: 700,
          lineHeight: "19px",
          textTransform: "uppercase",
          textAlign: align,
          letterSpacing: "0.03em",
        }}
      >
        {title}
      </div>

      <div
        style={{
          width: "100%",
          color: "rgba(255,255,255,0.75)",
          fontFamily: "'Josefin Sans', sans-serif",
          fontSize: "14px",
          fontWeight: 400,
          lineHeight: "21px",
          textAlign: align,
        }}
      >
        {text}
      </div>
    </div>
  );
}

export default function AppFeatures() {
  return (
    <div
      style={{
        width: "100%",
        height: 1770,
        position: "relative",
        fontFamily: "'Josefin Sans', sans-serif",
      }}
    >
      <img
        src={BG_IMAGE}
        alt=""
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: 1770,
          objectFit: "cover",
          objectPosition: "center top",
          pointerEvents: "none",
          userSelect: "none",
        }}
      />

      <h2
        style={{
          position: "absolute",
          left: 603,
          top: 120,
          width: 234,
          height: 48,
          margin: 0,
          color: "#FFFFFF",
          fontFamily: "'Josefin Sans', sans-serif",
          fontSize: "31.25px",
          fontStyle: "normal",
          fontWeight: 700,
          lineHeight: "47.25px",
          textTransform: "uppercase",
          whiteSpace: "nowrap",
          textAlign: "center",
        }}
      >
        App Features
      </h2>

      <p
        style={{
          position: "absolute",
          left: 419,
          top: 186,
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
          left: 430,
          top: 406,
         
          padding: 40,
          boxSizing: "border-box",
        }}
      >
        <img
          src={MOBILE_IMAGE}
          alt="App interface"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            borderRadius: 40,
          }}
        />
      </div>

      {features.map((f) => (
        <FeatureBox
          key={f.id}
          icon={f.icon}
          title={f.title}
          text={f.text}
          boxStyle={f.style}
          align={f.align}
        />
      ))}
    </div>
  );
}
