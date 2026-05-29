import { useEffect, useState } from "react";

const ICON_FB       = "src/OurRelativeTeam/Assets/facebook-fill.png";
const ICON_IG       = "src/OurRelativeTeam/Assets/instagram-fill.png";
const ICON_TW       = "src/OurRelativeTeam/Assets/twitter-fill.png";
const ICON_YT       = "src/OurRelativeTeam/Assets/youtube-fill.png";

const ROLES = ["App Developer", "UI/UX Designer","Website Developer"];

interface TeamMember {
  name: string;
  role: string;
  photo: string;
}

function DashedRing() {
  return (
    <img
      src="src/OurRelativeTeam/Assets/Group.png"
      alt=""
      aria-hidden
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 220,
        height: 220,
        objectFit: "contain",
        pointerEvents: "none",
        userSelect: "none",
      }}
    />
  );
}

function SocialIcon({ src, alt }: { src: string; alt: string }) {
  return (
    <img
      src={src}
      alt={alt}
      style={{ width: 24, height: 24, objectFit: "contain", display: "block" }}
    />
  );
}

function Divider() {
  return (
    <div
      style={{
        width: 1,
        height: 23,
        backgroundColor: "#D0D0D8",
        flexShrink: 0,
      }}
    />
  );
}

function TeamCard({ member }: { member: TeamMember }) {
  return (
    <div
      style={{
        width: 370,
        height: 580,
        flexShrink: 0,
        backgroundColor: "#FFFFFF",
        border: "1px solid #EBEBF0",
        borderRadius: 10,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingTop: 40,
        boxSizing: "border-box",
        boxShadow: "0 2px 16px rgba(0,0,0,0.05)",
      }}
    >
    
      <div style={{ position: "relative", width: 220, height: 220, flexShrink: 0, marginBottom: 32 }}>
        <DashedRing />
        <img
          src={member.photo}
          alt={member.name}
          style={{
            position: "absolute",
            top: 11,
            left: 11,
            width: 198,
            height: 198,
            borderRadius: "50%",
            objectFit: "cover",
            objectPosition: "center top",
            background: "lightgray",
          }}
        />
      </div>

      <div
        style={{
          width: 216,
          height: 48,
          color: "#232233",
          fontFamily: "'Josefin Sans', sans-serif",
          fontSize: "31.25px",
          fontWeight: 700,
          lineHeight: "47.25px",
          textTransform: "uppercase",
          textAlign: "center",
          whiteSpace: "nowrap",
          textOverflow: "ellipsis",
          marginBottom: 2,
        }}
      >
        {member.name}
      </div>

      <div
        style={{
          width: 170,
          height: 30,
          color: "#6C6C72",
          fontFamily: "'Josefin Sans', sans-serif",
          fontSize: "20px",
          fontWeight: 600,
          lineHeight: "30px",
          textTransform: "uppercase",
          textAlign: "center",
          whiteSpace: "nowrap",
          marginBottom: 16,
        }}
      >
        {member.role}
      </div>

      <p
        style={{
          width: 326,
          height: 61,
          margin: "0 0 28px 0",
          color: "#6C6C72",
          fontFamily: "'Josefin Sans', sans-serif",
          fontSize: "16px",
          fontWeight: 400,
          lineHeight: "24px",
          textAlign: "center",
        }}
      >
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit
        vitae. Est tellus vitae.
      </p>

      <div
        style={{
          width: 282,
          height: 24,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 31,
          position: "absolute",
          top:504,
        }}
      >
        <SocialIcon src={ICON_FB} alt="Facebook" />
        <Divider />
        <SocialIcon src={ICON_IG} alt="Instagram" />
        <Divider />
        <SocialIcon src={ICON_TW} alt="Twitter" />
        <Divider />
        <SocialIcon src={ICON_YT} alt="YouTube" />
      </div>
    </div>
  );
}

export default function OurRelativeTeam() {
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://randomuser.me/api/?results=3&inc=name,picture&nat=us,gb,au")
      .then((r) => r.json())
      .then((data) => {
        const members: TeamMember[] = data.results.map(
          (u: {
            name: { first: string;  };
            picture: { large: string };
          }, i: number) => ({
            name: `${u.name.first}`,
            role: ROLES[i] ?? "Team Member",
            photo: u.picture.large,
          })
        );
        setTeam(members);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
  
    <div
      style={{
        width: "100%",
        backgroundColor: "#fff",
        paddingTop: 120,
        paddingBottom: 120,
        paddingLeft: 135,
        paddingRight: 135,
        boxSizing: "border-box",
      }}
    >
     
      <div style={{ width: 1170, height: 781, position: "relative", margin: "0 auto" }}>

        
        <h2
          style={{
            position: "absolute",
            left: 426,
            top: 0,
            width: 318,
            height: 48,
            margin: 0,
            color: "#232233",
            fontFamily: "'Josefin Sans', sans-serif",
            fontSize: "31.25px",
            fontWeight: 700,
            lineHeight: "47.25px",
            textTransform: "uppercase",
            textAlign: "center",
            whiteSpace: "nowrap",
          }}
        >
          Our Relative Team
        </h2>

       
        <p
          style={{
            position: "absolute",
            left: 284,
            top: 71,
            width: 601,
            height: 70,
            margin: 0,
            color: "#6C6C72",
            textAlign: "center",
            fontFamily: "'Josefin Sans', sans-serif",
            fontSize: "16px",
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
            left: 0,
            top: 201,
            width: 1170,
            height: 580,
            display: "flex",
            flexDirection: "row",
            alignItems: "stretch",
            gap: 30,
          }}
        >
          {loading
            ? 
              [0, 1, 2].map((i) => (
                <div
                  key={i}
                  style={{
                    width: 370,
                    height: 580,
                    borderRadius: 10,
                    border: "1px solid #EBEBF0",
                    backgroundColor: "#F5F5FA",
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div style={{ color: "#AAAABC", fontFamily: "'Josefin Sans',sans-serif", fontSize: 14 }}>
                    Loading…
                  </div>
                </div>
              ))
            : team.map((member) => (
                <TeamCard key={member.name} member={member} />
              ))}
        </div>
      </div>
    </div>
  );
}
