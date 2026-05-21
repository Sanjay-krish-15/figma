import React from "react";


const MOBILE_IMAGE = "src/Appinterface/Assets/Union.png";        
const STORE_BADGES = "src/Appinterface/Assets/Download Store.png";         

const stats = [
  { icon: "download", value: "59865", label: "DOWNLOAD" },
  { icon: "like",     value: "29852", label: "LIKE" },
  { icon: "star",     value: "1500",  label: "5 STAR RATING" },
];

function StatIcon({ type }: { type: string }) {
  if (type === "download") {
    return (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 16L7 11H10V4H14V11H17L12 16Z" />
        <path d="M5 18H19V20H5V18Z" />
      </svg>
    );
  }
  if (type === "like") {
    return (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
        <path d="M7 22H4C3.46957 22 2.96086 21.7893 2.58579 21.4142C2.21071 21.0391 2 20.5304 2 20V13C2 12.4696 2.21071 11.9609 2.58579 11.5858C2.96086 11.2107 3.46957 11 4 11H7M14 9V5C14 4.20435 13.6839 3.44129 13.1213 2.87868C12.5587 2.31607 11.7956 2 11 2L7 11V22H18.28C18.7623 22.0055 19.2304 21.8364 19.5979 21.524C19.9654 21.2116 20.2077 20.7769 20.28 20.3L21.66 11.3C21.7035 11.0134 21.6842 10.7207 21.6033 10.4423C21.5225 10.1638 21.3821 9.90629 21.1919 9.68751C21.0016 9.46873 20.7661 9.29393 20.5016 9.17522C20.2371 9.0565 19.9499 8.99672 19.66 9H14Z" strokeWidth="0"/>
      </svg>
    );
  }
  
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
    </svg>
  );
}

export default function DownloadAppNow() {
  return (    
    <div
      style={{ width: 1166, height: 506, position: "relative", backgroundColor: "#fff", margin : "120px 138px" }}
    >   
     
      <h2
        style={{
          position: "absolute",
          left: 0,
          top: 17,
          color: "#232233",
          fontFamily: "'Josefin Sans', sans-serif",
          fontSize: "31.25px",
          fontStyle: "normal",
          fontWeight: 700,
          lineHeight: "47.25px",
          textTransform: "uppercase",
          margin: 0,
          whiteSpace: "nowrap",
        }}
      >
        Download App Now
      </h2>
      
      <p
        style={{
          position: "absolute",
          left: 0,
          top: 66,
          width: 570,
          height: 87,
          margin: 0,
          color: "#555",
          fontFamily: "'Josefin Sans', sans-serif",
          fontSize: "15px",
          lineHeight: "29px",
          
        }}
      >
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit
        vitae. Est tellus vitae, nullam lobortis enim. Faucibus amet etiam tincidunt
        rhoncus, ullamcorper velit. Ullamcorper risus tempor, ac nunc libero urna,
        feugiat.
      </p>
      
      <img
        src={STORE_BADGES}
        alt="Get it on Google Play and Download on the App Store"
        style={{
          position: "absolute",
          left: 0,
          top: 193,
          width: 325,
          height: 47,
          objectFit: "contain",
        }}
      />   

     
      {stats.map((stat, i) => (
        <div
          key={stat.icon}
          style={{
            position: "absolute",
            left: i * 200,   // x: 0, 200, 400
            top: 299,
            width: 170,
            height: 176,
            backgroundColor: "#6C63FF",
            borderRadius: 8,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
          }}
        >
          <StatIcon type={stat.icon} />
          <span
            style={{
              fontFamily: "'Josefin Sans', sans-serif",
              fontSize: "22px",
              fontWeight: 700,
              color: "#fff",
              lineHeight: "1",
            }}
          >
            {stat.value}
          </span>
          <span
            style={{
              fontFamily: "'Josefin Sans', sans-serif",
              fontSize: "13px",
              fontWeight: 600,
              color: "#fff",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
            }}
          >
            {stat.label}
          </span>
        </div>
      ))}

    
      <img
        src={MOBILE_IMAGE}
        alt="App mockup"
        style={{
          position: "absolute",
          right: 0,
          top: 13,          
          width: 516,
          height: 480,
          objectFit: "contain",
        }}
      />
    </div>
  );
}
