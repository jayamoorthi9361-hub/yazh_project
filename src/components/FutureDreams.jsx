import useIsMobile from "../hooks/useIsMobile";

export default function FutureDreams() {
  const isMobile = useIsMobile();
  const dreams = [
    {
      emoji: "☕",
      title: "Morning Coffee Together",
      description:
        "Starting every day with smiles, conversations, and your beautiful presence.",
    },
    {
      emoji: "🌅",
      title: "Watching Sunsets",
      description:
        "Collecting peaceful evenings and unforgettable memories side by side.",
    },
    {
      emoji: "📸",
      title: "Creating More Memories",
      description:
        "Filling our lives with laughter, adventures, photos, and countless happy moments.",
    },
    {
      emoji: "✈️",
      title: "Exploring New Places",
      description:
        "Discovering beautiful destinations together and making every journey special.",
    },
    {
      emoji: "🏡",
      title: "A Beautiful Future",
      description:
        "Building a future filled with happiness, trust, support, and endless love.",
    },
    {
      emoji: "💜",
      title: "Growing Old Together",
      description:
        "Looking back one day and smiling at every beautiful memory we created.",
    },
  ];

  return (
    <section id="future-dreams" style={{ ...styles.section, padding: isMobile ? "80px 16px" : "100px 20px" }}>
      <h2 style={{ ...styles.title, fontSize: isMobile ? "2.3rem" : "3.5rem" }}>
        Future Memories We Dream Of 💜
      </h2>

      <p style={{ ...styles.subtitle, fontSize: isMobile ? "1rem" : "1.1rem", marginBottom: isMobile ? "40px" : "70px" }}>
        The future feels beautiful because you are in it.
      </p>

      <div style={{ ...styles.grid, gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit, minmax(320px, 1fr))", gap: isMobile ? "20px" : "30px" }}>
        {dreams.map((dream, index) => (
          <div
            key={index}
            style={{ ...styles.card, padding: isMobile ? "24px 20px" : "40px 30px" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform =
                "translateY(-10px)";
              e.currentTarget.style.boxShadow =
                "0 25px 50px rgba(124,58,237,0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform =
                "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 15px 35px rgba(124,58,237,0.12)";
            }}
          >
            <div style={styles.emoji}>
              {dream.emoji}
            </div>

            <h3 style={styles.cardTitle}>
              {dream.title}
            </h3>

            <p style={styles.cardDescription}>
              {dream.description}
            </p>
          </div>
        ))}
      </div>

      <div style={{ ...styles.quoteBox, padding: isMobile ? "24px 18px" : "35px" }}>
        <p style={{ ...styles.quote, fontSize: isMobile ? "1.05rem" : "1.3rem" }}>
          💜 No matter what tomorrow brings,
          my favorite future will always be the one
          that includes you.
        </p>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: "100px 20px",
    background:
      "linear-gradient(135deg,#faf5ff 0%,#fdf4ff 100%)",
  },

  title: {
    textAlign: "center",
    fontSize: "3.5rem",
    color: "#7c3aed",
    fontWeight: "700",
    marginBottom: "15px",
  },

  subtitle: {
    textAlign: "center",
    color: "#6b7280",
    fontSize: "1.1rem",
    marginBottom: "70px",
  },

  grid: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit, minmax(320px, 1fr))",
    gap: "30px",
  },

  card: {
    background: "#ffffff",
    padding: "40px 30px",
    borderRadius: "25px",
    textAlign: "center",
    cursor: "pointer",
    transition: "all 0.4s ease",
    boxShadow:
      "0 15px 35px rgba(124,58,237,0.12)",
    border:
      "1px solid rgba(124,58,237,0.08)",
  },

  emoji: {
    fontSize: "3.5rem",
    marginBottom: "20px",
  },

  cardTitle: {
    color: "#7c3aed",
    fontSize: "1.5rem",
    marginBottom: "15px",
    fontWeight: "600",
  },

  cardDescription: {
    color: "#4b5563",
    lineHeight: "1.8",
    fontSize: "1rem",
  },

  quoteBox: {
    maxWidth: "850px",
    margin: "70px auto 0",
    background: "#ffffff",
    padding: "35px",
    borderRadius: "25px",
    boxShadow:
      "0 15px 35px rgba(124,58,237,0.1)",
  },

  quote: {
    textAlign: "center",
    color: "#7c3aed",
    fontSize: "1.3rem",
    fontStyle: "italic",
    lineHeight: "1.8",
    margin: 0,
    fontWeight: "500",
  },
};