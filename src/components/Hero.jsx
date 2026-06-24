import React from "react";
import yazhiniImg from "../assets/photos/yazhini8.png";
import useIsMobile from "../hooks/useIsMobile";

export default function Hero() {
  const isMobile = useIsMobile();

  return (
    <section id="hero" style={{ ...styles.hero, padding: isMobile ? "90px 16px 70px" : "100px 20px" }}>
      <div style={styles.overlay}></div>

      {/* Floating Hearts */}
      <div style={styles.heart1}>💜</div>
      <div style={styles.heart2}>❤️</div>
      <div style={styles.heart3}>💖</div>

      <div
        style={{
          ...styles.container,
          flexDirection: isMobile ? "column" : "row",
          gap: isMobile ? "35px" : "70px",
          textAlign: isMobile ? "center" : "left",
        }}
      >
        {/* Left Content */}
        <div style={{ ...styles.content, minWidth: 0, width: isMobile ? "100%" : "auto" }}>
          <p style={styles.subtitle}>
            TO MY FAVORITE PERSON 💜
          </p>

          <h1 style={{ ...styles.title, fontSize: isMobile ? "3rem" : "6rem" }}>
            Yazhini ❤️
          </h1>

          <p style={{ ...styles.description, fontSize: isMobile ? "1rem" : "1.25rem" }}>
            From our first chat on <strong>May 25, 2025</strong>,
            to every beautiful memory after that,
            you became the most special part of my life.
            <br />
            <br />
            Every smile, every conversation, and every moment with you
            has made my world brighter.
          </p>

          <button
            style={{ ...styles.button, width: isMobile ? "100%" : "auto" }}
            onClick={() =>
              document
                .getElementById("about")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Begin Our Journey →
          </button>

          <div style={styles.counter}>
            💜 Together Since May 25, 2025
          </div>

          <p style={styles.quote}>
            "Every love story is beautiful,
            but ours is my favorite." ❤️
          </p>
        </div>

        {/* Right Image */}
        <div style={{ ...styles.right, minWidth: 0, width: isMobile ? "100%" : "auto" }}>
          <div style={styles.imageWrapper}>
            <img
              src={yazhiniImg}
              alt="Yazhini"
              style={{
                ...styles.image,
                width: isMobile ? "100%" : "380px",
                height: isMobile ? "320px" : "480px",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  hero: {
    position: "relative",
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    padding: "100px 20px",
    background:
      "linear-gradient(135deg,#4c1d95 0%,#6d28d9 45%,#a855f7 100%)",
  },

  overlay: {
    position: "absolute",
    inset: 0,
    background: "rgba(0,0,0,0.15)",
  },

  container: {
    position: "relative",
    zIndex: 2,
    width: "100%",
    maxWidth: "1300px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "70px",
    flexWrap: "wrap",
  },

  content: {
    flex: 1,
    minWidth: "320px",
  },

  subtitle: {
    color: "rgba(255,255,255,0.9)",
    fontSize: "1rem",
    letterSpacing: "5px",
    marginBottom: "20px",
    fontWeight: "600",
  },

  title: {
    fontSize: "6rem",
    fontWeight: "800",
    color: "#ffffff",
    marginBottom: "25px",
    lineHeight: "1",
    textShadow: "0 10px 30px rgba(0,0,0,0.25)",
  },

  description: {
    fontSize: "1.25rem",
    lineHeight: "2",
    color: "rgba(255,255,255,0.92)",
    maxWidth: "650px",
    marginBottom: "35px",
  },

  button: {
    padding: "18px 45px",
    border: "none",
    borderRadius: "50px",
    background: "#ffffff",
    color: "#7c3aed",
    fontSize: "1rem",
    fontWeight: "700",
    cursor: "pointer",
    boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
    transition: "0.3s ease",
  },

  counter: {
    marginTop: "20px",
    color: "#fff",
    fontSize: "1rem",
    opacity: "0.9",
    fontWeight: "500",
  },

  quote: {
    marginTop: "25px",
    color: "rgba(255,255,255,0.85)",
    fontSize: "1.15rem",
    fontStyle: "italic",
    lineHeight: "1.8",
  },

  right: {
    flex: 1,
    minWidth: "320px",
    display: "flex",
    justifyContent: "center",
  },

  imageWrapper: {
    padding: "12px",
    borderRadius: "35px",
    background: "rgba(255,255,255,0.12)",
    backdropFilter: "blur(15px)",
    boxShadow: "0 25px 60px rgba(0,0,0,0.35)",
  },

  image: {
    width: "380px",
    height: "480px",
    objectFit: "cover",
    borderRadius: "25px",
    display: "block",
    border: "4px solid rgba(255,255,255,0.2)",
  },

  heart1: {
    position: "absolute",
    top: "15%",
    left: "8%",
    fontSize: "2.5rem",
    opacity: 0.25,
    zIndex: 1,
  },

  heart2: {
    position: "absolute",
    bottom: "20%",
    right: "10%",
    fontSize: "2rem",
    opacity: 0.25,
    zIndex: 1,
  },

  heart3: {
    position: "absolute",
    top: "10%",
    right: "25%",
    fontSize: "2.5rem",
    opacity: 0.25,
    zIndex: 1,
  },
};