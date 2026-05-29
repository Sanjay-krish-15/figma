import { Bot } from "lucide-react";

const BLOG_IMG_1   = "src/OurRecentBlog/Assets/image.png";   
const BLOG_IMG_2   = "src/OurRecentBlog/Assets/image-1.png"; 
const BLOG_IMG_3   = "src/OurRecentBlog/Assets/image-2.png";   
const EMAIL_ICON   = "src/OurRecentBlog/Assets/mail-fill.png";      
const CONTACT_ICON = "src/OurRecentBlog/Assets/phone-fill.png";   

const BLOGS = [
  {
    id: 1,
    image: BLOG_IMG_1,
    title: "THE SNAP PIXEL: HOW IT WORKS AND HOW TO INSTALL",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit vitae. Est tellus vitae, nullam lobortis enim.",
  },
  {
    id: 2,
    image: BLOG_IMG_2,
    title: "GLOBAL PARTNER SOLUTIONS: A PARTNERSHIP OF INNOVATION",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit vitae. Est tellus vitae, nullam lobortis enim.",
  },
  {
    id: 3,
    image: BLOG_IMG_3,
    title: "2021: AN OPPORTUNITY FOR SNAPCHATTERS TO START FRESH",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit vitae. Est tellus vitae, nullam lobortis enim.",
  },
];


function BlogCard({ blog }: { blog: (typeof BLOGS)[0] }) {
  return (
    <div
      style={{
        width: 370,
        height: 500,
        borderRadius: 10,
        backgroundColor: "#FFFFFF",
        boxShadow: "0 1px 10px 0 rgba(0,0,0,0.10)",
        position: "relative",
        flexShrink: 0,
        overflow: "hidden",
      }}
    >
  
      <img
        src={blog.image}
        alt={blog.title}
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 370,
          height: 228,
          objectFit: "cover",
          objectPosition: "center",
          display: "block",
        }}
      />

      <div
        style={{
          position: "absolute",
          left: 18,
          top: 248,
          width: 334,
          height: 60,
          color: "#232233",
          fontFamily: "'Josefin Sans', sans-serif",
          fontSize: "20px",
          fontWeight: 600,
          lineHeight: "30px",
          textTransform: "uppercase",
          overflow: "hidden",
        }}
      >
        {blog.title}
      </div>

      <p
        style={{
          position: "absolute",
          left: 18,
          top: 318,
          width: 334,
          height: 72,
          margin: 0,
          color: "#6C6C72",
          fontFamily: "'Josefin Sans', sans-serif",
          fontSize: "16px",
          fontWeight: 400,
          lineHeight: "24px",
          overflow: "hidden",
        }}
      >
        {blog.text}
      </p>

      <a
        href="#"
        style={{
          position: "absolute",
          left: 18,
          top: 418,
          width: 125,
          height: 26,
          color: "#5851EA",
          fontFamily: "'Josefin Sans', sans-serif",
          fontSize: "20px",
          fontWeight: 600,
          lineHeight: "130%",
          textDecorationLine: "underline",
          textDecorationStyle: "solid",
          textTransform: "uppercase",
          textDecorationSkipInk: "none",
          display: "block",
          whiteSpace: "nowrap",
        }}
      >
        Read More
      </a>
    </div>
  );
}

export default function OurRecentBlog() {
  return (
    <div>
    <div
      style={{
        width: "100%",
        backgroundColor: "#FFFFFF",
        paddingLeft: 135,
        paddingRight: 135,
        paddingTop: 60,
        paddingBottom: 0,
        boxSizing: "border-box",
      }}
    >
    
      <div
        style={{
          width: 1170,
          position: "relative",
          margin: "0 auto",
        }}
      >

        <h2
          style={{
            position: "absolute",
            left: 429,
            top: 0,
            margin: 0,
            color: "#232233",
            fontFamily: "'Josefin Sans', sans-serif",
            fontSize: "31.25px",
            fontWeight: 700,
            lineHeight: "47.25px",
            textTransform: "uppercase",
            whiteSpace: "nowrap",
          }}
        >
          Our Recent Blog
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
            overflow: "hidden",
          }}
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit
          vitae. Est tellus vitae, nullam lobortis enim. Faucibus amet etiam tincidunt rhoncus,
          ullamcorper velit. Ullamcorper risus tempor, ac nunc libero urna, feugiat.
        </p>

        <div style={{ height: 168 }} />

        <div
          style={{
            display: "flex",
            flexDirection: "row",
            gap: 30,
            width: 1170,
            height: 500,
            marginBottom: 60,
          }}
        >
          {BLOGS.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>

      </div>

      <div
        style={{
         
          width: 1170,
          height: 230,
          margin: "0 auto",
          borderRadius: 16,
          backgroundColor: "#FFFFFF",
          boxShadow: "0 4px 40px rgba(0,0,0,0.08)",
          border: "1px solid #EBEBF0",
          position: "relative",
          boxSizing: "border-box",
          zIndex: 10,
          transform: "translateY(75%)", 
      
        }}
      >
 
        <div
          style={{
            position: "absolute",
            left: 50,
            top: 65,
            width: 351,
            height: 100,
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: 18,
          }}
        >

          <div
            style={{
              width: 100,
              height: 100,
              borderRadius: "50%",
              backgroundColor: "#5B52E5",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <img
              src={EMAIL_ICON}
              alt="Email"
              style={{ width: 44, height: 44, objectFit: "contain", filter: "brightness(0) invert(1)" }}
            />
          </div>

    
          <div
            style={{
              color: "#232233",
              fontFamily: "'Josefin Sans', sans-serif",
              fontSize: "25px",
              fontWeight: 600,
              lineHeight: "37.5px",
              textTransform: "lowercase",
              whiteSpace: "nowrap",
            }}
          >
            info@youremail.com
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            left: 585,
            top: 57,
            width: 1,
            height: 117,
            backgroundColor: "#D0D0D8",
          }}
        />

      
        <div
          style={{
            position: "absolute",
            left: 635,
            top: 65,
            width: 327,
            height: 100,
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: 18,
          }}
        ></div>
          <div
            style={{
              width: 100,
              height: 100,
              borderRadius: "50%",
              backgroundColor: "#5B52E5",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              position:"absolute",
              left: 635,
              top: 65,
            }}
          >
            <img
              src={CONTACT_ICON}
              alt="Phone"
              style={{ width: 44, height: 44, objectFit: "contain", filter: "brightness(0) invert(1)" }}
            />
          </div>

     
          <div
            style={{
              color: "#232233",
              fontFamily: "'Josefin Sans', sans-serif",
              fontSize: "25px",
              fontWeight: 600,
              lineHeight: "37.5px",
              whiteSpace: "nowrap",
              position:"absolute",
              left: 765,
              top: 95,
            }}
          >
            +880 321 655 9985
          </div>
        </div>

      </div>

      <div style={{ height: 60 }} />
    </div>
  );
}
