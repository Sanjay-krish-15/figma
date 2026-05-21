import React, { useEffect, useState } from "react";


const BG_IMAGE    = "src/HappyCustomer/Assets/Background Image.png"; 
const SLIDER_DOTS = "src/HappyCustomer/Assets/Slider.png";     

interface Customer {
  name: string;
  role: string;
  photo: string;
}

const ROLES = ["Co-Founder", "Product Manager", "UX Lead", "Developer", "Designer"];
const PARA =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit vitae. Est tellus vitae, nullam lobortis enim. Faucibus amet etiam tincidunt rhoncus, ullamcorper velit. Ullamcorper risus tempor, ac nunc libero urna, feugiat.";

function SideCard({
  customer,
  style,
}: {
  customer: Customer | null;
  style: React.CSSProperties;
}) {
  return (
    <div
      style={{
        position: "absolute",
        width: 570,
        height: 330,
        borderRadius: 10,
        backgroundColor: "#FFFFFF",
        boxShadow: "0 4px 40px rgba(0,0,0,0.10)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "32px 40px",
        boxSizing: "border-box",
        ...style,
      }}
    >
      {customer && (
        <>
     
          <div
            style={{
              color: "#232233",
              fontFamily: "'Josefin Sans', sans-serif",
              fontSize: "31.25px",
              fontWeight: 700,
              lineHeight: "47.25px",
              textTransform: "uppercase",
              textAlign: "center",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              width: "100%",
              marginBottom: 8,
            }}
          >
            {customer.name.split(" ")[0]}
          </div>
          <p
            style={{
              margin: 0,
              color: "#6C6C72",
              fontFamily: "'Josefin Sans', sans-serif",
              fontSize: "16px",
              fontWeight: 400,
              lineHeight: "24px",
              textAlign: "center",
              display: "-webkit-box",
              WebkitLineClamp: 4,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {PARA}
          </p>
        </>
      )}
    </div>
  );
}

function CenterCard({ customer }: { customer: Customer | null }) {
  return (
    <div
      style={{
        position: "absolute",
        left: 335,
        top: 321,
        width: 770,
        height: 357,
        borderRadius: 10,
        backgroundColor: "#FFFFFF",
        boxShadow: "0 10px 100px 0 rgba(0,0,0,0.24)",
        padding: 10,
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        zIndex: 10,
      }}
    >
      {customer ? (
        <>
          <img
            src={customer.photo}
            alt={customer.name}
            style={{
              width: 96,
              height: 96,
              borderRadius: "50%",
              objectFit: "cover",
              objectPosition: "center top",
              marginTop: 30,
              marginBottom: 12,
              flexShrink: 0,
            }}
          />

          <div
            style={{
              color: "#232233",
              fontFamily: "'Josefin Sans', sans-serif",
              fontSize: "31.25px",
              fontWeight: 700,
              lineHeight: "47.25px",
              textTransform: "uppercase",
              textAlign: "center",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              maxWidth: 647,
            }}
          >
            {customer.name}
          </div>

          <div
            style={{
              color: "#6C6C72",
              fontFamily: "'Josefin Sans', sans-serif",
              fontSize: "20px",
              fontWeight: 600,
              lineHeight: "30px",
              textTransform: "uppercase",
              textAlign: "center",
              marginBottom: 12,
            }}
          >
            {customer.role}
          </div>

          <p
            style={{
              width: 647,
              height: 78,
              margin: 0,
              color: "#6C6C72",
              fontFamily: "'Josefin Sans', sans-serif",
              fontSize: "16px",
              fontWeight: 400,
              lineHeight: "24px",
              textAlign: "center",
              overflow: "hidden",
            }}
          >
            {PARA}
          </p>
        </>
      ) : (
        <div style={{ color: "#AAAABC", fontFamily: "'Josefin Sans',sans-serif", fontSize: 14, marginTop: 140 }}>
          Loading…
        </div>
      )}
    </div>
  );
}

export default function HappyCustomer() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    fetch("https://randomuser.me/api/?results=5&inc=name,picture&nat=us,gb,au")
      .then((r) => r.json())
      .then((data) => {
        const list: Customer[] = data.results.map(
          (u: { name: { first: string; last: string }; picture: { large: string } }, i: number) => ({
            name: `${u.name.first} ${u.name.last}`,
            role: ROLES[i % ROLES.length],
            photo: u.picture.large,
          })
        );
        setCustomers(list);
      })
      .catch(() => {});
  }, []);

  const total = customers.length || 5;
  const prev  = (active - 1 + total) % total;
  const next  = (active + 1) % total;

  return (
    <div style={{ width: "100%", height: 876, position: "relative", overflow: "hidden" }}>

      <img
        src={BG_IMAGE}
        alt=""
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          width:"100%",
          height: 876,
          objectFit: "cover",
          objectPosition: "center",
          pointerEvents: "none",
          userSelect: "none",
        }}
      />

      
      <h2
        style={{
          position: "absolute",
          left: 520,
          top: 120,
          margin: 0,
          color: "#FFFFFF",
          fontFamily: "'Josefin Sans', sans-serif",
          fontSize: "31.25px",
          fontWeight: 700,
          lineHeight: "47.25px",
          textTransform: "uppercase",
          whiteSpace: "nowrap",
        }}
      >
        Our Happy Customers
      </h2>

      <p
        style={{
          position: "absolute",
          left: 419,
          top: 191,
          width: 601,
          height: 70,
          margin: 0,
          color: "#FFFFFF",
          textAlign: "center",
          fontFamily: "'Josefin Sans', sans-serif",
          fontSize: "16px",
          fontWeight: 400,
          lineHeight: "24px",
          overflow: "hidden",
        }}
      >
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit
        vitae. Est tellus vitae, nullam lobortis enim. Faucibus amet etiam tincidunt rhoncus,
        ullamcorper velit. Ullamcorper risus tempor, ac nunc libero urna, feugiat.
      </p>

      <SideCard
        customer={customers[prev] ?? null}
        style={{ left: 134, top: 340, opacity: 0.95 }}
      />

      <SideCard
        customer={customers[next] ?? null}
        style={{ left: 735, top: 335, opacity: 0.95 }}
      />

   
      <CenterCard customer={customers[active] ?? null} />

      <div
        style={{
          position: "absolute",
          left: 662,
          top: 738,
          display: "flex",
          alignItems: "center",
          gap: 8,
          cursor: "pointer",
        }}
      >
        <img
          src={SLIDER_DOTS}
          alt="slide indicators"
          style={{ objectFit: "contain", userSelect: "none" }}
          onClick={(e) => {
            const rect = (e.currentTarget as HTMLImageElement).getBoundingClientRect();
            const mid  = rect.left + rect.width / 2;
            if (e.clientX < mid) setActive(prev);
            else setActive(next);
          }}
        />
      </div>
    </div>
  );
}
