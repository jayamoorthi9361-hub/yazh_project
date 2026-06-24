import useIsMobile from "../hooks/useIsMobile";

export default function LoveLetter() {
  const isMobile = useIsMobile();

  return (
    <section id="letter" style={{ ...styles.section, padding: isMobile ? "80px 16px" : "100px 20px" }}>
      <h2 style={{ ...styles.title, fontSize: isMobile ? "2.3rem" : "3.5rem", marginBottom: isMobile ? "30px" : "50px" }}>A Letter To Yazhini 💌</h2>

      <div style={{ ...styles.letterCard, padding: isMobile ? "24px 16px" : "60px" }}>
        <p style={{ ...styles.quote, fontSize: isMobile ? "1rem" : "1.1rem" }}>
          "The best thing that ever happened to me was meeting you." 💜
        </p>

        <h3 style={{ ...styles.greeting, fontSize: isMobile ? "1.5rem" : "2rem" }}>My Dearest Yazhini, 💜</h3>

        <p style={styles.paragraph}>
          From the very first conversation on May 25, 2025, you brought
          something special into my life. What started as a simple chat slowly
          became one of the most beautiful chapters of my journey.
        </p>

        <p style={styles.paragraph}>
          Your smile brings peace to my heart, your voice brings comfort to my
          soul, and your presence turns ordinary moments into unforgettable
          memories. Every day with you feels like a blessing that I never want
          to take for granted.
        </p>

        <p style={styles.paragraph}>
          Thank you for every laugh, every conversation, every memory, and every
          moment we have shared together. You have become one of the most
          precious people in my life, and I cherish every second spent with you.
        </p>

        <p style={styles.paragraph}>
          Through every smile, every message, and every memory, you have given
          me countless reasons to be grateful. You make ordinary days feel
          magical and every moment feel meaningful.
        </p>

        <p style={styles.paragraph}>
          No matter what the future holds, one thing will always remain true —
          you will always have a special place in my heart. You are one of the
          greatest blessings in my life, and I will always cherish the memories
          we create together.
        </p>

        <div style={styles.divider}></div>

        <h3 style={{ ...styles.loveText, fontSize: isMobile ? "1.5rem" : "2rem" }}>I Love You Forever ❤️</h3>

        <div style={styles.signature}>
          <p>Always Yours,</p>
          <h4>Jay ❤️</h4>
        </div>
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
    marginBottom: "50px",
    fontWeight: "700",
  },

  letterCard: {
    maxWidth: "900px",
    margin: "0 auto",
    background: "#ffffff",
    padding: "60px",
    borderRadius: "30px",
    boxShadow: "0 20px 50px rgba(124,58,237,0.12)",
    border: "1px solid rgba(124,58,237,0.08)",
  },

  quote: {
    textAlign: "center",
    color: "#a855f7",
    fontStyle: "italic",
    fontSize: "1.1rem",
    marginBottom: "35px",
    lineHeight: "1.8",
  },

  greeting: {
    textAlign: "center",
    fontSize: "2rem",
    color: "#7c3aed",
    marginBottom: "35px",
    fontWeight: "700",
  },

  paragraph: {
    fontSize: "1.15rem",
    color: "#4b5563",
    lineHeight: "2",
    textAlign: "center",
    marginBottom: "25px",
  },

  divider: {
    width: "120px",
    height: "3px",
    background: "#c084fc",
    margin: "40px auto",
    borderRadius: "10px",
  },

  loveText: {
    textAlign: "center",
    color: "#e11d48",
    fontSize: "2rem",
    marginBottom: "30px",
    fontWeight: "700",
  },

  signature: {
    textAlign: "center",
    color: "#6b7280",
    fontStyle: "italic",
    lineHeight: "1.8",
  },
};