import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const BG_IMAGE  = "./public/Assets/Background Image.png";
const LOGO_IMAGE = "./public/Assets/Logo.png";
const EMAIL_ICON = "./public/Assets/mail-fill.png";
const PHONE_ICON = "./public/Assets/phone-fill.png";
const ICON_FB    = "./public/Assets/facebook-fill.png";
const ICON_IG    = "./public/Assets/instagram-fill.png";
const ICON_TW    = "./public/Assets/twitter-fill.png";
const ICON_YT    = "./public/Assets/youtube-fill.png";

const NAV_LEFT = [
  { label: "Home",     x: 188 },
  { label: "About",    x: 291 },
  { label: "Features", x: 402 },
];
const NAV_RIGHT = [
  { label: "Screenshot", x: 864 },
  { label: "Blog",       x: 1042 },
];

export default function BlogHero() {
  const [activeNav, setActiveNav] = useState("Blog");
  const navigate = useNavigate();

  return (
    <div style={{ width: "100%", height: 400, position: "relative" }}>

      {/* Background */}
      <img
        src={BG_IMAGE}
        alt=""
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: 400,
          objectFit: "cover",
          objectPosition: "center top",
          pointerEvents: "none",
          userSelect: "none",
        }}
      />

      {/* Top info bar */}
      <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: 57, display: "flex", alignItems: "center" }}>

        {/* Email */}
        <div style={{ position: "absolute", left: 135, top: 35, width: 183, height: 24, display: "flex", alignItems: "center", gap: 8 }}>
          <img src={EMAIL_ICON} alt="Email" style={{ width: 18, height: 18, objectFit: "contain", filter: "brightness(0) invert(1)" }} />
          <span style={{ color: "#fff", fontFamily: "'Josefin Sans', sans-serif", fontSize: "14px", fontWeight: 400, lineHeight: "24px", whiteSpace: "nowrap" }}>
            Info@youremail.com
          </span>
        </div>

        {/* Phone */}
        <div style={{ position: "absolute", left: 365, top: 35, width: 145, height: 24, display: "flex", alignItems: "center", gap: 8 }}>
          <img src={PHONE_ICON} alt="Phone" style={{ width: 18, height: 18, objectFit: "contain", filter: "brightness(0) invert(1)" }} />
          <span style={{ color: "#fff", fontFamily: "'Josefin Sans', sans-serif", fontSize: "14px", fontWeight: 400, lineHeight: "24px", whiteSpace: "nowrap" }}>
            (480) 555-0103
          </span>
        </div>

        {/* Social icons */}
        <div style={{ position: "absolute", right: 105, top: 35, width: 162, height: 18, display: "flex", alignItems: "center", gap: 30 }}>
          {[
            { src: ICON_FB, alt: "Facebook" },
            { src: ICON_IG, alt: "Instagram" },
            { src: ICON_TW, alt: "Twitter" },
            { src: ICON_YT, alt: "YouTube" },
          ].map((icon) => (
            <img key={icon.alt} src={icon.src} alt={icon.alt}
              style={{ width: 18, height: 18, objectFit: "contain", filter: "brightness(0) invert(1)", cursor: "pointer" }}
            />
          ))}
        </div>
      </div>

      {/* Navbar */}
      <div style={{
        position: "absolute", left: 136, top: 74, width: 1170, height: 60,
        borderRadius: 6, backgroundColor: "#FFFFFF", boxShadow: "0 4px 24px rgba(0,0,0,0.10)",
      }}>

        {/* Left nav links — clicking navigates back to home */}
        {NAV_LEFT.map((item) => (
          <button
            key={item.label}
            onClick={() => {
              setActiveNav(item.label);
              navigate("/");
            }}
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

        {/* Center logo box — clicking goes to home */}
        <div
          onClick={() => navigate("/")}
          style={{
            position: "absolute", left: 485, top: -15, width: 200, height: 90,
            borderRadius: 6, backgroundColor: "#FFFFFF", boxShadow: "0 4px 20px rgba(0,0,0,0.12)",
            display: "flex", alignItems: "center", justifyContent: "center",
            zIndex: 10, cursor: "pointer",
          }}
        >
          <img src={LOGO_IMAGE} alt="Appolly" style={{ maxWidth: 152, maxHeight: 48, objectFit: "contain" }} />
        </div>

        {/* Right nav links — Blog uses Link, Screenshot uses button */}
        {NAV_RIGHT.map((item) =>
          item.label === "Blog" ? (
            <Link
              key={item.label}
              to="/blog"
              onClick={() => setActiveNav("Blog")}
              style={{
                position: "absolute",
                left: item.x - 136,
                top: 17,
                color: activeNav === "Blog" ? "#5956E9" : "#232233",
                fontFamily: "'Josefin Sans', sans-serif",
                fontSize: "20px",
                fontWeight: 600,
                lineHeight: "30px",
                textTransform: "uppercase",
                textDecoration: activeNav === "Blog" ? "underline" : "none",
                textDecorationStyle: "solid",
                textUnderlineOffset: "3px",
                whiteSpace: "nowrap",
                display: "block",
              }}
            >
              {item.label}
            </Link>
          ) : (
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
          )
        )}

        {/* Download button */}
        <button style={{
          position: "absolute", left: 1007, top: 5, width: 158, height: 50,
          borderRadius: 5, backgroundColor: "#5956E9", border: "none", cursor: "pointer",
          color: "#FFFFFF", fontFamily: "'Josefin Sans', sans-serif", fontSize: "20px",
          fontWeight: 600, lineHeight: "30px", textTransform: "uppercase", whiteSpace: "nowrap",
        }}>
          Download
        </button>
      </div>

      {/* BLOG heading */}
      <h1 style={{
        position: "absolute",
        left: 650,
        top: 220,
        color: "white",
        fontFamily: "'Josefin Sans', sans-serif",
        fontSize: "48px",
        fontWeight: 700,
        lineHeight: "130%",
        textTransform: "uppercase",
        margin: 0,
      }}>
        Blog
      </h1>

      {/* Breadcrumb: Home/Blog — Home part navigates back */}
      <div style={{
        position: "absolute",
        left: 650,
        top: 300,
        display: "flex",
        alignItems: "center",
        gap: 4,
        fontFamily: "'Josefin Sans', sans-serif",
        fontSize: "16px",
        fontWeight: 400,
        lineHeight: "150%",
      }}>
        <span
          onClick={() => navigate("/")}
          style={{ color: "rgba(255,255,255,0.75)", cursor: "pointer", textTransform: "uppercase" }}
        >
          Home
        </span>
        <span style={{ color: "rgba(255,255,255,0.75)" }}>/</span>
        <span style={{ color: "#FFFFFF", textTransform: "uppercase" }}>Blog</span>
      </div>

    </div>
  );
}
