import { useState } from "react";
import useIsMobile from "../hooks/useIsMobile";

import yazhini1 from "../assets/photos/yazhini2.jpeg";
import yazhini2 from "../assets/photos/yazhini3.jpeg";
import yazhini3 from "../assets/photos/yazhini4.jpeg";
import yazhini4 from "../assets/photos/yazhini5.jpg";
import yazhini5 from "../assets/photos/yazhini6.jpeg";
import yazhini6 from "../assets/photos/yazhini7.png";

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);
  const isMobile = useIsMobile();

  const galleryItems = [
    {
      image: yazhini1,
      title: "The Smile That Brightens My Day ✨",
    },
    {
      image: yazhini2,
      title: "My Purple Princess 💜",
    },
    {
      image: yazhini3,
      title: "Moments I Cherish Forever ❤️",
    },
    {
      image: yazhini4,
      title: "The Most Beautiful Soul 🌸",
    },
    {
      image: yazhini5,
      title: "Memories Written In My Heart 📸",
    },
    {
      image: yazhini6,
      title: "My Favorite Person, Always 💕",
    },
  ];

  return (
    <section id="gallery" style={{ ...styles.section, padding: isMobile ? "80px 16px" : "100px 20px" }}>
      <h2 style={{ ...styles.title, fontSize: isMobile ? "2.3rem" : "3.5rem" }}>Beautiful Memories With Yazhini 💜</h2>

      <p style={{ ...styles.subtitle, fontSize: isMobile ? "1rem" : "1.1rem", marginBottom: isMobile ? "35px" : "60px" }}>
        Every picture holds a memory, every memory holds a piece of my heart. 💜
      </p>

      <div style={{ ...styles.grid, gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit, minmax(320px, 1fr))", gap: isMobile ? "20px" : "30px" }}>
        {galleryItems.map((item, index) => (
          <div
            key={index}
            style={{ ...styles.card, height: isMobile ? "320px" : "450px" }}
            onClick={() => setSelectedImage(item)}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-10px)";
              e.currentTarget.style.boxShadow =
                "0 25px 50px rgba(124,58,237,0.25)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 15px 35px rgba(124,58,237,0.15)";
            }}
          >
            <img
              src={item.image}
              alt={item.title}
              style={styles.image}
            />

            <div style={styles.overlay}>
              <h3 style={styles.cardTitle}>{item.title}</h3>
            </div>
          </div>
        ))}
      </div>

      <div style={{ ...styles.quoteBox, padding: isMobile ? "24px 18px" : "35px" }}>
        <p style={{ ...styles.quote, fontSize: isMobile ? "1.1rem" : "1.4rem" }}>
          "Among all the beautiful memories in my life,
          the ones with you are my favorite." ❤️
        </p>
      </div>

      {selectedImage && (
        <div
          style={styles.lightbox}
          onClick={() => setSelectedImage(null)}
        >
          <div
            style={styles.lightboxContent}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              style={styles.closeButton}
              onClick={() => setSelectedImage(null)}
            >
              ✕
            </button>

            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              style={styles.lightboxImage}
            />

            <h3 style={styles.lightboxTitle}>
              {selectedImage.title}
            </h3>
          </div>
        </div>
      )}
    </section>
  );
}

const styles = {
  section: {
    padding: "100px 20px",
    background: "linear-gradient(135deg,#faf5ff 0%,#fdf4ff 100%)",
  },

  title: {
    textAlign: "center",
    fontSize: "3.5rem",
    color: "#7c3aed",
    marginBottom: "15px",
    fontWeight: "700",
  },

  subtitle: {
    textAlign: "center",
    color: "#6b7280",
    marginBottom: "60px",
    fontSize: "1.1rem",
    maxWidth: "700px",
    marginInline: "auto",
  },

  grid: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: "30px",
  },

  card: {
    position: "relative",
    overflow: "hidden",
    borderRadius: "25px",
    height: "450px",
    cursor: "pointer",
    transition: "all 0.4s ease",
    boxShadow: "0 15px 35px rgba(124,58,237,0.15)",
    background: "#fff",
  },

  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  },

  overlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: "25px",
    background:
      "linear-gradient(to top, rgba(0,0,0,0.9), transparent)",
  },

  cardTitle: {
    color: "#fff",
    margin: 0,
    fontSize: "1.2rem",
    fontWeight: "600",
    lineHeight: "1.5",
  },

  quoteBox: {
    maxWidth: "800px",
    margin: "70px auto 0",
    padding: "35px",
    textAlign: "center",
    borderRadius: "25px",
    background: "#ffffff",
    boxShadow: "0 15px 35px rgba(124,58,237,0.1)",
  },

  quote: {
    fontSize: "1.4rem",
    color: "#7c3aed",
    fontStyle: "italic",
    lineHeight: "1.8",
    margin: 0,
  },

  lightbox: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.92)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 9999,
    padding: "20px",
  },

  lightboxContent: {
    position: "relative",
    maxWidth: "900px",
    width: "100%",
    textAlign: "center",
  },

  lightboxImage: {
    width: "100%",
    maxHeight: "85vh",
    objectFit: "contain",
    borderRadius: "20px",
  },

  lightboxTitle: {
    color: "#ffffff",
    marginTop: "20px",
    fontSize: "1.5rem",
    fontWeight: "600",
  },

  closeButton: {
    position: "absolute",
    top: "-50px",
    right: "0",
    background: "transparent",
    border: "none",
    color: "#ffffff",
    fontSize: "2rem",
    cursor: "pointer",
  },
};