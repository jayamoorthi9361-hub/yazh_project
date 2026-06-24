import { useState, useEffect } from "react";
import yazhiniImg from "../assets/photos/yazhini1.jpg";
import useIsMobile from "../hooks/useIsMobile";

export default function About() {
  const [isVisible, setIsVisible] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      });
    });

    const element = document.getElementById("about");

    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  return (
    <section id="about" style={{ ...styles.section, padding: isMobile ? "4rem 1rem" : "6rem 2rem", minHeight: isMobile ? "auto" : "100vh" }}>
      <div
        style={{
          ...styles.container,
          gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
          gap: isMobile ? "2rem" : "4rem",
        }}
      >
        {/* Image Section */}
        <div
          style={{
            ...styles.photoContainer,
            opacity: isVisible ? 1 : 0,
            transform: isVisible
              ? "translateY(0)"
              : "translateY(50px)",
            transition: "all 0.8s ease",
          }}
        >
          <div style={{ ...styles.photoPlaceholder, height: isMobile ? "420px" : "850px" }}>
            <img
              src={yazhiniImg}
              alt="Yazhini"
              style={styles.image}
            />
          </div>
        </div>

        {/* Text Section */}
        <div
          style={{
            ...styles.textContainer,
            opacity: isVisible ? 1 : 0,
            transform: isVisible
              ? "translateX(0)"
              : "translateX(50px)",
            transition: "all 1s ease",
          }}
        >
          <h2 style={{ ...styles.title, fontSize: isMobile ? "2.3rem" : "3.5rem" }}>About Yazhini 💜</h2>

          <p style={{ ...styles.description, fontSize: isMobile ? "1.2rem" : "1.8rem" }}>
            "The girl who turned ordinary moments into unforgettable memories."
          </p>

          <p style={{ ...styles.details, fontSize: isMobile ? "1rem" : "1.15rem" }}>
            Yazhini
            <br />
            <br />
            Your smile brings peace.
            Your voice brings comfort.
            Your presence turns ordinary moments into beautiful memories.
            <br />
            <br />
            From our first chat on <strong>May 25, 2025</strong>,
            to every moment we've shared since,
            you have become one of the most special parts of my life.
            <br />
            <br />
            Every conversation, every laugh, and every memory with you
            is something I cherish deeply.
            You are not just a beautiful person,
            but a beautiful chapter in my story. ❤️
          </p>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: "6rem 2rem",
    background:
      "linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%)",
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
  },

  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "4rem",
    alignItems: "center",
  },

  photoContainer: {
    textAlign: "center",
  },

  photoPlaceholder: {
    width: "100%",
    maxWidth: "650px",
    height: "850px",
    borderRadius: "30px",
    overflow: "hidden",
    boxShadow: "0 20px 50px rgba(124, 58, 237, 0.2)",
    margin: "0 auto",
  },

  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
    transition: "transform 0.5s ease",
    
  },

  textContainer: {
    padding: "1rem",
  },

  title: {
    fontSize: "3.5rem",
    fontWeight: "700",
    color: "#7c3aed",
    marginBottom: "1.5rem",
  },

  description: {
    fontSize: "1.8rem",
    fontStyle: "italic",
    fontWeight: "600",
    color: "#374151",
    lineHeight: "1.7",
    marginBottom: "2rem",
  },

  details: {
    fontSize: "1.15rem",
    color: "#4b5563",
    lineHeight: "2",
  },
};