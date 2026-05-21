import { useState } from "react";

const ICON_FB = "src/Footer/Assets/facebook-fill.png";
const ICON_IG = "src/Footer/Assets/instagram-fill.png";
const ICON_TW = "src/Footer/Assets/twitter-fill.png";
const ICON_YT = "src/Footer/Assets/youtube-fill.png";

function SocialIcon({ src, alt }: { src: string; alt: string }) {
  return (
    <img
      src={src}
      alt={alt}
      style={{
        width: 24,
        height: 24,
        objectFit: "contain",
        display: "block",
        filter: "brightness(0) invert(1)",
      }}
    />
  );
}

function SocialDivider() {
  return (
    <div
      style={{
        width: 1,
        height: 20,
        backgroundColor: "rgba(255,255,255,0.35)",
        flexShrink: 0,
      }}
    />
  );
}

function SendArrow() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path
        d="M5 12H19M19 12L13 6M19 12L13 18"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const QUICK_LINKS = ["About", "Features", "Screenshot", "Blog"];

export default function Footer() {
  const [email, setEmail] = useState("");

  return (
    <footer
      style={{
        width: "100%",
        height: 542,
        position: "relative",
        backgroundColor: "#1E1D35",
        overflow: "hidden",
        boxSizing: "border-box",
      }}
    >

   
      <div
        style={{
          position: "absolute",
          left: 135,
          top: 235,
          width: 97,
          height: 48,
          color: "#FFFFFF",
          fontFamily: "'Josefin Sans', sans-serif",
          fontSize: "31.25px",
          fontWeight: 700,
          lineHeight: "47.25px",
          textTransform: "uppercase",
          whiteSpace: "nowrap",
        }}
      >
        Logo
      </div>

     
      <p
        style={{
          position: "absolute",
          left: 135,
          top: 284,
          width: 334,
          height: 72,
          margin: 0,
          color: "#FFFFFF",
          fontFamily: "'Josefin Sans', sans-serif",
          fontSize: "16px",
          fontWeight: 400,
          lineHeight: "24px",
          overflow: "hidden",
        }}
      >
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit vitae.
        Est tellus vitae, nullam lobortis enim.
      </p>

    
      <div
        style={{
          position: "absolute",
          left: 135,
          top: 394,
          width: 276,
          height: 24,
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: 12,
        }}
      >
        <SocialIcon src={ICON_FB} alt="Facebook" />
        <SocialDivider />
        <SocialIcon src={ICON_IG} alt="Instagram" />
        <SocialDivider />
        <SocialIcon src={ICON_TW} alt="Twitter" />
        <SocialDivider />
        <SocialIcon src={ICON_YT} alt="YouTube" />
      </div>


    
      <div
        style={{
          position: "absolute",
          left: 535,
          top: 235,
          color: "#FFFFFF",
          fontFamily: "'Josefin Sans', sans-serif",
          fontSize: "25px",
          fontWeight: 600,
          lineHeight: "37.5px",
          textTransform: "uppercase",
          whiteSpace: "nowrap",
        }}
      >
        Quick Link
      </div>

    
      {QUICK_LINKS.map((link, i) => (
        <a
          key={link}
          href="#"
          style={{
            position: "absolute",
            left: 535,
            top: 284 + i * 36,
            color: "#FFFFFF",
            fontFamily: "'Josefin Sans', sans-serif",
            fontSize: "16px",
            fontWeight: 400,
            lineHeight: "24px",
            textDecoration: "none",
            whiteSpace: "nowrap",
            display: "block",
          }}
        >
          {link}
        </a>
      ))}


      
      <div
        style={{
          position: "absolute",
          left: 935,
          top: 235,
          color: "#FFFFFF",
          fontFamily: "'Josefin Sans', sans-serif",
          fontSize: "25px",
          fontWeight: 600,
          lineHeight: "37.5px",
          textTransform: "uppercase",
          whiteSpace: "nowrap",
        }}
      >
        News Letter
      </div>

      <p
        style={{
          position: "absolute",
          left: 935,
          top: 284,
          width: 369,
          margin: 0,
          color: "#FFFFFF",
          fontFamily: "'Josefin Sans', sans-serif",
          fontSize: "16px",
          fontWeight: 400,
          lineHeight: "24px",
        }}
      >
        Subscribe our newsletter to get our latest update &amp; news
      </p>

      <div
        style={{
          position: "absolute",
          left: 935,
          top: 365,
          width: 369,
          height: 50,
          borderRadius: 4,
          backgroundColor: "#FFFFFF",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          overflow: "hidden",
        }}
      >
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email address"
          style={{
            flex: 1,
            height: "100%",
            border: "none",
            outline: "none",
            paddingLeft: 14,
            paddingRight: 8,
            color: "#6C6C72",
            fontFamily: "'Josefin Sans', sans-serif",
            fontSize: "16px",
            fontWeight: 400,
            lineHeight: "24px",
            backgroundColor: "transparent",
            boxSizing: "border-box",
          }}
        />

        <button
          onClick={() => { if (email) { alert(`Subscribed: ${email}`); setEmail(""); } }}
          style={{
            width: 52,
            height: 46,
            flexShrink: 0,
            backgroundColor: "#5956E9",
            border: "none",
            borderRadius: 4,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginRight: 2,
          }}
        >
          <SendArrow />
        </button>
      </div>


      <div
        style={{
          position: "absolute",
          left: 135,
          top: 470,
          width: 1167,
          height: 1,
          backgroundColor: "rgba(255,255,255,0.15)",
        }}
      />

   
      <div
        style={{
          position: "absolute",
          left: 531,
          top: 500,
          width: 378,
          height: 24,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 6,
          color: "#FFFFFF",
          fontFamily: "'Josefin Sans', sans-serif",
          fontSize: "16px",
          fontWeight: 400,
          lineHeight: "24px",
          whiteSpace: "nowrap",
        }}
      >
   
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <circle cx="8" cy="8" r="7" stroke="white" strokeWidth="1.4" />
          <path
            d="M10.2 6.4C9.8 5.9 9.1 5.6 8.4 5.6C6.9 5.6 5.7 6.8 5.7 8.3C5.7 9.8 6.9 11 8.4 11C9.1 11 9.8 10.7 10.2 10.2"
            stroke="white"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
        Copyright 2021 Ojjomedia. All Right Reserved.
      </div>

    </footer>
  );
}
