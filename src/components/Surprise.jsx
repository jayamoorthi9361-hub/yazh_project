import { useState } from "react";
import useIsMobile from "../hooks/useIsMobile";

export default function Surprise() {
  const [showMessage, setShowMessage] = useState(false);
  const isMobile = useIsMobile();

  const createConfetti = () => {
    const colors = [
      "#7c3aed",
      "#a855f7",
      "#c084fc",
      "#ec4899",
      "#f472b6",
    ];

    for (let i = 0; i < 80; i++) {
      const piece = document.createElement("div");

      piece.style.position = "fixed";
      piece.style.left = Math.random() * window.innerWidth + "px";
      piece.style.top = "-20px";
      piece.style.width = "10px";
      piece.style.height = "10px";
      piece.style.background =
        colors[Math.floor(Math.random() * colors.length)];
      piece.style.borderRadius = "50%";
      piece.style.zIndex = "9999";
      piece.style.pointerEvents = "none";

      document.body.appendChild(piece);

      const animation = piece.animate(
        [
          {
            transform: "translateY(0px) rotate(0deg)",
            opacity: 1,
          },
          {
            transform: `translateY(${window.innerHeight}px) rotate(720deg)`,
            opacity: 0,
          },
        ],
        {
          duration: 3000,
          easing: "ease-out",
        }
      );

      animation.onfinish = () => piece.remove();
    }
  };

  const handleSurprise = () => {
    createConfetti();
    setShowMessage(true);
  };

  return (
    <section style={{ ...styles.section, padding: isMobile ? "80px 16px" : "120px 20px" }}>
      <div style={styles.container}>
        <h2 style={{ ...styles.title, fontSize: isMobile ? "2.6rem" : "4rem" }}>Open My Heart ❤️</h2>

        <button
          style={{ ...styles.button, padding: isMobile ? "16px 32px" : "18px 50px", fontSize: isMobile ? "1rem" : "1.2rem" }}
          onClick={handleSurprise}
        >
          Open My Heart 💜
        </button>

        {showMessage && (
          <>
            <div style={{ ...styles.quoteBox, padding: isMobile ? "24px 18px" : "40px" }}>
              <p style={{ ...styles.quote, fontSize: isMobile ? "1.2rem" : "1.8rem" }}>
                "From the first chat on May 25, 2025,
                to every beautiful memory after,
                you became my favorite part of life." ❤️
              </p>
            </div>

            <div style={{ ...styles.messageCard, padding: isMobile ? "24px 18px" : "50px" }}>
              <h3 style={{ ...styles.messageTitle, fontSize: isMobile ? "1.5rem" : "2rem" }}>
                Dear Yazhini 💜
              </h3>

              <p style={styles.message}>
                Thank you for being one of the most
                beautiful parts of my life.
              </p>

              <p style={styles.message}>
                Your smile brings peace,
                your voice brings comfort,
                and your presence makes every day special.
              </p>

              <p style={styles.message}>
                Every memory with you is something
                I will cherish forever.
              </p>

              <h3 style={{ ...styles.footerText, fontSize: isMobile ? "1.5rem" : "2rem" }}>
                I Love You Forever ❤️
              </h3>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: "120px 20px",
    background:
      "linear-gradient(135deg,#faf5ff 0%,#fdf2f8 50%,#f5f3ff 100%)",
    minHeight: "100vh",
  },

  container: {
    maxWidth: "1000px",
    margin: "0 auto",
    textAlign: "center",
  },

  title: {
    fontSize: "4rem",
    color: "#7c3aed",
    marginBottom: "40px",
    fontWeight: "700",
  },

  button: {
    background:
      "linear-gradient(135deg,#ec4899,#f472b6)",
    color: "#fff",
    border: "none",
    padding: "18px 50px",
    borderRadius: "50px",
    fontSize: "1.2rem",
    fontWeight: "600",
    cursor: "pointer",
    boxShadow:
      "0 15px 30px rgba(236,72,153,0.3)",
    marginBottom: "50px",
  },

  quoteBox: {
    background: "#fff",
    padding: "40px",
    borderRadius: "25px",
    marginBottom: "30px",
    boxShadow:
      "0 15px 35px rgba(124,58,237,0.12)",
  },

  quote: {
    fontSize: "1.8rem",
    color: "#4c1d95",
    fontWeight: "600",
    lineHeight: "1.8",
  },

  messageCard: {
    background: "#fff",
    padding: "50px",
    borderRadius: "25px",
    boxShadow:
      "0 15px 35px rgba(124,58,237,0.12)",
  },

  messageTitle: {
    color: "#7c3aed",
    fontSize: "2rem",
    marginBottom: "25px",
  },

  message: {
    color: "#4b5563",
    fontSize: "1.1rem",
    lineHeight: "2",
    marginBottom: "20px",
  },

  footerText: {
    color: "#e11d48",
    fontSize: "2rem",
    marginTop: "30px",
  },
};