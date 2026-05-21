import { useState } from "react";

const BG_IMAGE      = "./public/Assets/Background Image.png";   
const LOGO_IMAGE    = "./public/Assets/Logo.png";               
const MOBILE_IMAGE  = "./public/Assets/Mobile App Mockup 1.png";       
const STORE_BADGES  = "./public/Assets/Download Icon.png";       
const EMAIL_ICON    = "./public/Assets/mail-fill.png";         
const PHONE_ICON    = "./public/Assets/phone-fill.png";         
const ICON_FB       = "./public/Assets/facebook-fill.png";      
const ICON_IG       = "./public/Assets/instagram-fill.png";     
const ICON_TW       = "./public/Assets/twitter-fill.png";       
const ICON_YT       = "./public/Assets/youtube-fill.png";       

const NAV_LEFT = [
  { label: "Home",     x: 188, active: true },
  { label: "About",    x: 291, active: false },
  { label: "Features", x: 402, active: false },
];
const NAV_RIGHT = [
  { label: "Screenshot", x: 864 },
  { label: "Blog",       x: 1042 },
];

export default function HeroSection() {
  const [activeNav, setActiveNav] = useState("Home");

  return (

    <div style={{ width:"100%", height: 1024, position: "relative" }}>

  
      <img
        src={BG_IMAGE}
        alt=""
        aria-hidden
        className="absolute inset-0 w-full h-[1024px] object-cover object-top pointer-events-none select-none"
      />

     
      <div
        className="absolute left-0 top-0 flex h-[57px] w-full items-center"
      >
        
        <div
          style={{
            position: "absolute",
            left: 135,
            top: 35,
            width: 183,
            height: 24,
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <img src={EMAIL_ICON} alt="Email" style={{ width: 18, height: 18, objectFit: "contain", filter: "brightness(0) invert(1)" }} />
          <span style={{
            color: "#fff",
            fontFamily: "'Josefin Sans', sans-serif",
            fontSize: "14px",
            fontWeight: 400,
            lineHeight: "24px",
            whiteSpace: "nowrap",
          }}>
            Info@youremail.com
          </span>
        </div>

        <div
          style={{
            position: "absolute",
            left: 365,
            top: 35,
            width: 145,
            height: 24,
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <img src={PHONE_ICON} alt="Phone" style={{ width: 18, height: 18, objectFit: "contain", filter: "brightness(0) invert(1)" }} />
          <span style={{
            color: "#fff",
            fontFamily: "'Josefin Sans', sans-serif",
            fontSize: "14px",
            fontWeight: 400,
            lineHeight: "24px",
            whiteSpace: "nowrap",
          }}>
            (480) 555-0103
          </span>
        </div>

        
        <div
          style={{
            position: "absolute",
            right: 135,
            top: 35,
            width: 162,
            height: 18,
            display: "flex",
            alignItems: "center",
            gap: 18,
          }}
        >
          {[
            { src: ICON_FB, alt: "Facebook" },
            { src: ICON_IG, alt: "Instagram" },
            { src: ICON_TW, alt: "Twitter" },
            { src: ICON_YT, alt: "YouTube" },
          ].map((icon) => (
            <img
              key={icon.alt}
              src={icon.src}
              alt={icon.alt}
              style={{
                width: 18,
                height: 18,
                objectFit: "contain",
                filter: "brightness(0) invert(1)",
                cursor: "pointer",
              }}
            />
          ))}
        </div>
      </div>

   
      <div
        style={{
          position: "absolute",
          left: 136,
          top: 74,
          width: 1170,
          height: 60,
          borderRadius: 6,
          backgroundColor: "#FFFFFF",
          boxShadow: "0 4px 24px rgba(0,0,0,0.10)",
        }}
      >
     
        {NAV_LEFT.map((item) => (
          <button
            key={item.label}
            onClick={() => setActiveNav(item.label)}
            style={{
              position: "absolute",
              left: item.x - 136,
              top: 17,
              border: "none",
              background: "transparent",
              cursor: "pointer",
              padding: 0,
              color: activeNav === item.label ? "#5956E9" : "#232233",
              fontFamily: "'Josefin Sans', sans-serif",
              fontSize: "20px",
              fontWeight: 600,
              lineHeight: "130%",
              textTransform: "uppercase",
              textDecoration: activeNav === item.label ? "underline" : "none",
              textDecorationStyle: "solid",
              textUnderlineOffset: "3px",
              whiteSpace: "nowrap",
            }}
          >
            {item.label}
          </button>
        ))}

        
        <div
          style={{
            position: "absolute",
            left: 485,  
            top: -15,    
            width: 200,
            height: 90,
            borderRadius: 6,
            backgroundColor: "#FFFFFF",
            boxShadow: "0 4px 20px rgba(0,0,0,0.12)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 10,
          }}
        >
          <img
            src={LOGO_IMAGE}
            alt="Appolly"
            style={{
              maxWidth: 152,    // 200 - 16 - 31 margins
              maxHeight: 48,
              objectFit: "contain",
            }}
          />
        </div>

       
        {NAV_RIGHT.map((item) => (
          <button
            key={item.label}
            onClick={() => setActiveNav(item.label)}
            style={{
              position: "absolute",
              left: item.x - 136,
              top: 17,
              border: "none",
              background: "transparent",
              cursor: "pointer",
              padding: 0,
              color: activeNav === item.label ? "#5956E9" : "#232233",
              fontFamily: "'Josefin Sans', sans-serif",
              fontSize: "20px",
              fontWeight: 600,
              lineHeight: "30px",
              textTransform: "uppercase",
              textDecoration: activeNav === item.label ? "underline" : "none",
              whiteSpace: "nowrap",
            }}
          >
            {item.label}
          </button>
        ))}

       
        <button
          style={{
            position: "absolute",
            left: 1007,
            top: 5,
            width: 158,
            height: 50,
            borderRadius: 5,
            backgroundColor: "#5956E9",
            border: "none",
            cursor: "pointer",
            color: "#FFFFFF",
            fontFamily: "'Josefin Sans', sans-serif",
            fontSize: "20px",
            fontWeight: 600,
            lineHeight: "30px",
            textTransform: "uppercase",
            whiteSpace: "nowrap",
          }}
        >
          Download
        </button>
      </div>


      <div
        style={{
          position: "absolute",
          left: 185,
          top: 321,
          width: 570,
          height: 535,
          border: "18px solid #7572FF",
          borderRadius: 4,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "absolute",
          left: 135,
          top: 372,
          width: 570,
          height: 432,
          backgroundColor: "rgba(255,255,255,0.95)",
          borderRadius: 4,
        }}
      />

      
      <div
        style={{
          position: "absolute",
          left: 165,
          top: 412,
          width: 517,
          height: 126,
          color: "#5956E9",
          fontFamily: "'Josefin Sans', sans-serif",
          fontSize: "48.83px",
          fontWeight: 700,
          lineHeight: "130%",
          textTransform: "uppercase",
          overflow: "hidden",
        }}
      >
        A Great App Makes Your Life Better
      </div>

      <p
        style={{
          position: "absolute",
          left: 165,
          top: 556,
          width: 487,
          height: 66,
          margin: 0,
          color: "#6C6C72",
          fontFamily: "'Josefin Sans', sans-serif",
          fontSize: "16px",
          fontWeight: 400,
          lineHeight: "24px",
          overflow: "hidden",
        }}
      >
        Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit
        officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud
        amet.
      </p>

      
      <div
        style={{
          position: "absolute",
          left: 165,
          top: 674,
          width: 289,
          height: 38,
          color: "#232233",
          fontFamily: "'Josefin Sans', sans-serif",
          fontSize: "25px",
          fontWeight: 600,
          lineHeight: "37.5px",
          textTransform: "uppercase",
          whiteSpace: "nowrap",
        }}
      >
        Download App Now
      </div>

      
      <img
        src={STORE_BADGES}
        alt="Download on Google Play and App Store"
        style={{
          position: "absolute",
          left: 165,
          top: 717,
          width: 314,
          height: 47,
          objectFit: "contain",
        }}
      />


      
      <img
        src={MOBILE_IMAGE}
        alt="App interface"
        style={{
          position: "absolute",
          left: 760,
          top: 216,
          width: 646,
          height: 725,
          objectFit: "contain",
          userSelect: "none",
          pointerEvents: "none",
        }}
      />

    </div>
  );
}
