import { useState } from "react";
import useIsMobile from "../hooks/useIsMobile";

export default function Reasons() {
  const [activeCard, setActiveCard] = useState(null);
  const isMobile = useIsMobile();

  const reasons = [
    {
      title: "Your Smile ✨",
      message:
        "🌸 உன் ஒரு புன்னகை போதும், என் நாள் முழுவதும் அழகாகிவிடும்; உன் அருகாமை சாதாரண தருணங்களைக்கூட பொக்கிஷமான நினைவுகளாக மாற்றிவிடுகிறது.",
    },
    {
      title: "Your Kind Heart 💜",
      message:
        "உன் அன்பு, அக்கறை, மற்றும் கருணை நிறைந்த இதயம், நான் வாழ்வில் அறிந்த மிக அழகான ஆன்மாக்களில் ஒன்றாக உன்னை மாற்றியுள்ளது.",
    },
    {
      title: "Your Presence 🌸",
      message:
        "நீ என் வாழ்க்கையில் இருப்பது ஒரு அழகான வரம்; உன்னால் என் உலகம் இன்னும் மகிழ்ச்சியாகவும், இலகுவாகவும், அர்த்தமுள்ளதாகவும் மாறியுள்ளது. 💜✨",
    },
    {
      title: "Your Support ❤️",
      message:
       "வாழ்க்கைப் பயணத்தில் நான் எடுக்கும் ஒவ்வொரு அடியிலும், ஊக்கமாகவும், நம்பிக்கையாகவும், உறுதுணையாகவும் என்னுடன் இருப்பவள் நீ. 🌸💕",
    },
    {
      title: "Your Voice 🎶",
      message:
        "உன் குரல் என் மனதிற்கு ஒரு இனிய இசை போன்றது; அதை கேட்கும் ஒவ்வொரு முறையும் கவலைகள் மறைந்து, மகிழ்ச்சி மட்டும் நிறைகிறது. 🌸💕",
    },

    {
      title: "Everything About You 💕",
      message:
      "உன் புன்னகையில் அழகு இருக்கிறது, உன் குணத்தில் இனிமை இருக்கிறது, உன் இதயத்தில் அன்பு நிறைந்திருக்கிறது; இவை அனைத்தும் சேர்ந்து உன்னை உண்மையிலேயே ஒரு அரிய பொக்கிஷமாக மாற்றுகின்றன. 🌸💕",
    },
  ];

  return (
    <section id="reasons" style={{ ...styles.section, padding: isMobile ? "80px 16px" : "100px 20px" }}>
      <h2 style={{ ...styles.title, fontSize: isMobile ? "2.3rem" : "3.5rem" }}>Reasons Why I Love You ❤️</h2>

      <p style={{ ...styles.subtitle, fontSize: isMobile ? "1rem" : "1.1rem", marginBottom: isMobile ? "35px" : "60px" }}>
        Every day gives me a new reason to love you even more.
      </p>

      <div style={{ ...styles.grid, gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit, minmax(320px, 1fr))", gap: isMobile ? "20px" : "30px" }}>
        {reasons.map((reason, index) => (
          <div
            key={index}
            style={{
              ...styles.card,
              padding: isMobile ? "24px 20px" : "35px",
              minHeight: isMobile ? "220px" : "280px",
              transform:
                activeCard === index
                  ? "translateY(-10px)"
                  : "translateY(0)",
            }}
            onClick={() =>
              setActiveCard(activeCard === index ? null : index)
            }
          >
            <div style={styles.heart}>💜</div>

            <h3 style={styles.cardTitle}>{reason.title}</h3>

            {activeCard === index ? (
              <p style={styles.message}>{reason.message}</p>
            ) : (
              <p style={styles.clickText}>Click to reveal ✨</p>
            )}
          </div>
        ))}
      </div>

      <div style={{ ...styles.footerQuote, fontSize: isMobile ? "1.1rem" : "1.4rem", padding: isMobile ? "0 8px" : "0" }}>
        💜 Out of all the reasons, my favorite one is simply...
        because you are YOU.
      </div>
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
  },

  grid: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: "30px",
  },

  card: {
    background: "#ffffff",
    borderRadius: "25px",
    padding: "35px",
    minHeight: "280px",
    textAlign: "center",
    cursor: "pointer",
    transition: "all 0.4s ease",
    boxShadow: "0 15px 35px rgba(124,58,237,0.12)",
    border: "1px solid rgba(124,58,237,0.08)",
  },

  heart: {
    fontSize: "2rem",
    marginBottom: "15px",
  },

  cardTitle: {
    color: "#7c3aed",
    fontSize: "1.5rem",
    marginBottom: "25px",
    fontWeight: "600",
  },

  clickText: {
    color: "#9ca3af",
    fontStyle: "italic",
    marginTop: "40px",
    fontSize: "1rem",
  },

  message: {
    color: "#4b5563",
    lineHeight: "1.9",
    fontSize: "1rem",
    animation: "fadeIn 0.5s ease",
  },

  footerQuote: {
    textAlign: "center",
    marginTop: "70px",
    fontSize: "1.4rem",
    color: "#7c3aed",
    fontWeight: "600",
    fontStyle: "italic",
    maxWidth: "800px",
    marginLeft: "auto",
    marginRight: "auto",
    lineHeight: "1.8",
  },
};