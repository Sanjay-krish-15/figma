import { useEffect, useState } from "react";

interface BlogPost {
  id: number;
  image: string;
  title: string;
  body: string;
}

interface SidePost {
  id: number;
  image: string;
  title: string;
}

const CATEGORIES = [
  "E-Commerce App",
  "Banking App",
  "Business App",
  "Video App",
  "E-Commerce App",
];

const TAGS = ["Ecommerce App", "Music App", "Bank App", "Social App"];

function ReadMore({ href = "#" }: { href?: string }) {
  return (
    <a
      href={href}
      style={{
        display: "inline-block",
        width: 125,
        height: 26,
        color: "#5956E9",
        fontFamily: "'Josefin Sans', sans-serif",
        fontSize: "20px",
        fontWeight: 600,
        lineHeight: "130%",
        textDecorationLine: "underline",
        textDecorationStyle: "solid",
        textDecorationSkipInk: "none",
        textTransform: "uppercase",
        whiteSpace: "nowrap",
      }}
    >
      Read More
    </a>
  );
}


function HRule({ width = 770 }: { width?: number }) {
  return (
    <div
      style={{
        width,
        height: 1,
        backgroundColor: "#E8E8EE",
        flexShrink: 0,
      }}
    />
  );
}


function PageBtn({
  n,
  active,
  onClick,
}: {
  n: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        width: 14,
        height: 30,
        border: "none",
        background: "transparent",
        cursor: "pointer",
        color: active ? "#5956E9" : "#6C6C72",
        fontFamily: "'Josefin Sans', sans-serif",
        fontSize: "24px",
        fontWeight: 600,
        lineHeight: "30px",
        textTransform: "uppercase",
        padding: 0,
        textDecoration: active ? "underline" : "none",
      }}
    >
      {n}
    </button>
  );
}

export default function BlogContent() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [sidePosts, setSidePosts] = useState<SidePost[]>([]);
  const [searchVal, setSearchVal] = useState("");
  const [activePage, setActivePage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
      .then((r) => r.json())
      .then((data: { id: number; title: string; body: string }[]) => {
        const mapped: BlogPost[] = data.map((p, i) => ({
          id: p.id,
          image: `https://picsum.photos/seed/blog${i + 1}/770/300`,
          title: p.title.toUpperCase(),
          body: p.body,
        }));
        setPosts(mapped);
        setLoading(false);
      })
      .catch(() => setLoading(false));

    
    fetch("https://jsonplaceholder.typicode.com/posts?_start=5&_limit=5")
      .then((r) => r.json())
      .then((data: { id: number; title: string }[]) => {
        const mapped: SidePost[] = data.map((p, i) => ({
          id: p.id,
          image: `https://picsum.photos/seed/side${i + 1}/370/180`,
          title: p.title.toUpperCase(),
        }));
        setSidePosts(mapped);
      })
      .catch(() => {});
  }, []);

  return (
   
    <div
      style={{
        width: "100%",
        backgroundColor: "#FFFFFF",
        position: "relative",
        paddingTop: 60,
        paddingBottom: 80,
        boxSizing: "border-box",
      }}
    >
     
      <div
        style={{
          position: "absolute",
          left: 135,
          top: 60,
          width: 771,
        }}
      >
        {loading ? (
          <div
            style={{
              height: 300,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#AAAABC",
              fontFamily: "'Josefin Sans', sans-serif",
            }}
          >
            Loading posts…
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 60 }}>
            {posts.map((post) => (
          
              <div
                key={post.id}
                style={{
                  width: 771,
                  display: "flex",
                  flexDirection: "column",
                  gap: 0,
                }}
              >
                
                <img
                  src={post.image}
                  alt={post.title}
                  style={{
                    width: 770,
                    height: 300,
                    objectFit: "cover",
                    borderRadius: 10,
                    display: "block",
                    flexShrink: 0,
                  }}
                />

                
                <div style={{ height: 50 }} />

                
                <div
                  style={{
                    width: 771,
                    minHeight: 60,
                    color: "#232233",
                    fontFamily: "'Josefin Sans', sans-serif",
                    fontSize: "39.063px",
                    fontWeight: 600,
                    lineHeight: "58.5px",
                    textTransform: "uppercase",
                    overflow: "hidden",
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                  }}
                >
                  {post.title}
                </div>

                
                <div style={{ height: 18 }} />

                <p
                  style={{
                    width: 770,
                    height: 92,
                    margin: 0,
                    color: "#6C6C72",
                    fontFamily: "'Josefin Sans', sans-serif",
                    fontSize: "16px",
                    fontWeight: 400,
                    lineHeight: "24px",
                    overflow: "hidden",
                  }}
                >
                  {post.body}
                </p>

                
                <div style={{ height: 40 }} />

               
                <ReadMore href="#" />
              </div>
            ))}
          </div>
        )}

        
        <div style={{ marginTop: 60 }}>
          <HRule width={770} />
        </div>

        <div
          style={{
            width: 770,
            height: 70,
            marginTop: 40,
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: 30,
          }}
        >
          {[1, 2, 3, 4, 5].map((n) => (
            <PageBtn
              key={n}
              n={n}
              active={activePage === n}
              onClick={() => setActivePage(n)}
            />
          ))}
        </div>
      </div>


      <div
        style={{
          position: "absolute",
          left: 935,
          top: 60,
          width: 370,
          display: "flex",
          flexDirection: "column",
          gap: 0,
        }}
      >

        
        <div
          style={{
            width: 370,
            height: 60,
            border: "1px solid #E0E0EA",
            borderRadius: 4,
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: "#FFFFFF",
            boxSizing: "border-box",
            paddingLeft: 18,
            gap: 18,
          }}
        >
        
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <circle cx="11" cy="11" r="7" stroke="#6C6C72" strokeWidth="1.8" />
            <path d="M16.5 16.5L21 21" stroke="#6C6C72" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
         
          <input
            type="text"
            placeholder="Search for..."
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            style={{
              border: "none",
              outline: "none",
              flex: 1,
              color: "#6C6C72",
              fontFamily: "'Josefin Sans', sans-serif",
              fontSize: "16px",
              fontWeight: 400,
              lineHeight: "24px",
              backgroundColor: "transparent",
            }}
          />
        </div>

       
        <div style={{ height: 40 }} />
        <HRule width={370} />
        <div style={{ height: 40 }} />

        <div
          style={{
            width: 223,
            height: 48,
            color: "#232233",
            fontFamily: "'Josefin Sans', sans-serif",
            fontSize: "31.25px",
            fontWeight: 700,
            lineHeight: "47.25px",
            textTransform: "uppercase",
            whiteSpace: "nowrap",
            marginBottom: 20,
          }}
        >
          Recent Post
        </div>

        
        <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
          {sidePosts.length === 0
            ? [0, 1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  style={{
                    width: 370,
                    height: 288,
                    borderRadius: 6,
                    backgroundColor: "#F5F5FA",
                  }}
                />
              ))
            : sidePosts.map((sp) => (
                <div
                  key={sp.id}
                  style={{
                    width: 370,
                    height: 288,
                    display: "flex",
                    flexDirection: "column",
                    gap: 0,
                  }}
                >
                 
                  <div style={{ height: 61 }} />
                  <img
                    src={sp.image}
                    alt={sp.title}
                    style={{
                      width: 370,
                      height: 180,
                      objectFit: "cover",
                      borderRadius: 6,
                      display: "block",
                      flexShrink: 0,
                    }}
                  />
                  
                  <div style={{ height: 18 }} />
                  <div
                    style={{
                      width: 370,
                      height: 90,
                      color: "#232233",
                      fontFamily: "'Josefin Sans', sans-serif",
                      fontSize: "20px",
                      fontWeight: 600,
                      lineHeight: "30px",
                      textTransform: "uppercase",
                      overflow: "hidden",
                      display: "-webkit-box",
                      WebkitLineClamp: 4,
                      WebkitBoxOrient: "vertical",
                    }}
                  >
                    {sp.title}
                  </div>
                </div>
              ))}
        </div>

        <div style={{ height: 40 }} />
        <HRule width={370} />
        <div style={{ height: 40 }} />

        <div style={{ width: 214, minHeight: 283 }}>
       
          <div
            style={{
              width: 174,
              height: 48,
              color: "#232233",
              fontFamily: "'Josefin Sans', sans-serif",
              fontSize: "31.25px",
              fontWeight: 700,
              lineHeight: "47.25px",
              textTransform: "uppercase",
              whiteSpace: "nowrap",
              marginBottom: 13,
            }}
          >
            Category
          </div>

        
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {CATEGORIES.map((cat, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  cursor: "pointer",
                }}
              >
               
                <svg width="8" height="12" viewBox="0 0 8 12" fill="none">
                  <path d="M1 1L7 6L1 11" stroke="#5956E9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span
                  style={{
                    color: "#6C6C72",
                    fontFamily: "'Josefin Sans', sans-serif",
                    fontSize: "16px",
                    fontWeight: 400,
                    lineHeight: "24px",
                  }}
                >
                  {cat}
                </span>
              </div>
            ))}
          </div>
        </div>

       
        <div style={{ height: 40 }} />
        <HRule width={370} />
        <div style={{ height: 40 }} />

       
        <div style={{ width: 306, minHeight: 139 }}>
          <div
            style={{
              width: 80,
              height: 48,
              color: "#232233",
              fontFamily: "'Josefin Sans', sans-serif",
              fontSize: "31.25px",
              fontWeight: 700,
              lineHeight: "47.25px",
              textTransform: "uppercase",
              whiteSpace: "nowrap",
              marginBottom: 13,
            }}
          >
            Tags
          </div>

          
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 12,
            }}
          >
            {TAGS.map((tag) => (
              <div
                key={tag}
                style={{
                  padding: "6px 16px",
                  border: "1px solid #E0E0EA",
                  borderRadius: 4,
                  cursor: "pointer",
                  color: "#6C6C72",
                  fontFamily: "'Josefin Sans', sans-serif",
                  fontSize: "14px",
                  fontWeight: 400,
                  lineHeight: "22px",
                  whiteSpace: "nowrap",
                  backgroundColor: "#FAFAFF",
                  transition: "background 0.2s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.backgroundColor = "#5956E9";
                  (e.currentTarget as HTMLDivElement).style.color = "#fff";
                  (e.currentTarget as HTMLDivElement).style.borderColor = "#5956E9";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.backgroundColor = "#FAFAFF";
                  (e.currentTarget as HTMLDivElement).style.color = "#6C6C72";
                  (e.currentTarget as HTMLDivElement).style.borderColor = "#E0E0EA";
                }}
              >
                {tag}
              </div>
            ))}
          </div>
        </div>

      </div>

      <div style={{ height: 3500 }} />
    </div>
  );
}
