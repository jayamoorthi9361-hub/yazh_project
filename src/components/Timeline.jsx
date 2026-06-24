import { useState, useEffect } from "react";
import useIsMobile from "../hooks/useIsMobile";

export default function Timeline() {
  const [visibleItems, setVisibleItems] = useState({});
  const isMobile = useIsMobile();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleItems((prev) => ({
              ...prev,
              [entry.target.id]: true,
            }));
          }
        });
      },
      { threshold: 0.2 }
    );

    const items = document.querySelectorAll(".timeline-item");
    items.forEach((item) => observer.observe(item));

    return () => {
      items.forEach((item) => observer.unobserve(item));
    };
  }, []);

  const events = [
    {
      date: "25 May 2025",
      emoji: "💬",
      title: "The Beginning",
      description:
        "The day a simple message became the start of something beautiful.",
    },
    {
      date: "June 2025",
      emoji: "🌸",
      title: "Growing Together",
      description:
        "Every conversation brought us closer and created unforgettable memories.",
    },
    {
      date: "Beautiful Days",
      emoji: "📸",
      title: "Cherished Moments",
      description:
        "A collection of smiles, photos, laughter and memories we treasure.",
    },
    {
      date: "Today",
      emoji: "✨",
      title: "Still My Favorite Person",
      description:
        "No matter how many days pass, you remain the most special part of my life.",
    },
    {
      date: "Forever",
      emoji: "💜",
      title: "Our Journey Continues",
      description:
        "This is only the beginning of many more beautiful memories together.",
    },
  ];

  return (
    <section id="timeline" style={{ ...styles.section, padding: isMobile ? "80px 16px" : "100px 20px" }}>
      <h2 style={{ ...styles.title, fontSize: isMobile ? "2.4rem" : "3.5rem" }}>Our Story Timeline 💜</h2>

      <p style={{ ...styles.subtitle, fontSize: isMobile ? "1rem" : "1.1rem", marginBottom: isMobile ? "40px" : "80px" }}>
        The most beautiful chapter of my life started with you.
      </p>

      <div style={styles.timelineContainer}>
        <div style={{ ...styles.centerLine, display: isMobile ? "none" : "block" }}></div>

        {events.map((event, index) => (
          <div
            key={index}
            id={`timeline-${index}`}
            className="timeline-item"
            style={{
              ...styles.timelineItem,
              justifyContent: isMobile
                ? "center"
                : index % 2 === 0
                ? "flex-start"
                : "flex-end",
              opacity: visibleItems[`timeline-${index}`] ? 1 : 0,
              transform: visibleItems[`timeline-${index}`]
                ? "translateY(0)"
                : "translateY(50px)",
            }}
          >
            <div style={{ ...styles.card, width: isMobile ? "100%" : "42%" }}>
              <div style={styles.date}>{event.date}</div>

              <div style={styles.emoji}>{event.emoji}</div>

              <h3 style={styles.itemTitle}>{event.title}</h3>

              <p style={styles.itemDescription}>
                {event.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div style={styles.footerText}>
        💜 Every day with you becomes a beautiful memory.
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: "100px 20px",
    background:
      "linear-gradient(135deg, #faf5ff 0%, #fdf4ff 100%)",
    position: "relative",
  },

  title: {
    textAlign: "center",
    color: "#7c3aed",
    fontSize: "3.5rem",
    marginBottom: "10px",
    fontWeight: "700",
  },

  subtitle: {
    textAlign: "center",
    color: "#6b7280",
    fontSize: "1.1rem",
    marginBottom: "80px",
  },

  timelineContainer: {
    position: "relative",
    maxWidth: "1000px",
    margin: "0 auto",
  },

  centerLine: {
    position: "absolute",
    left: "50%",
    top: 0,
    bottom: 0,
    width: "4px",
    background:
      "linear-gradient(to bottom, #c084fc, #7c3aed)",
    transform: "translateX(-50%)",
    borderRadius: "10px",
  },

  timelineItem: {
    display: "flex",
    width: "100%",
    marginBottom: "50px",
    transition: "all 0.8s ease",
  },

  card: {
    width: "42%",
    background: "#ffffff",
    padding: "25px",
    borderRadius: "25px",
    boxShadow: "0 15px 35px rgba(124,58,237,0.15)",
    position: "relative",
  },

  date: {
    display: "inline-block",
    padding: "8px 16px",
    borderRadius: "20px",
    background: "#ede9fe",
    color: "#7c3aed",
    fontSize: "0.9rem",
    fontWeight: "600",
    marginBottom: "15px",
  },

  emoji: {
    fontSize: "2.5rem",
    marginBottom: "15px",
  },

  itemTitle: {
    color: "#4c1d95",
    marginBottom: "12px",
    fontSize: "1.4rem",
  },

  itemDescription: {
    color: "#4b5563",
    lineHeight: "1.8",
    fontSize: "1rem",
  },

  footerText: {
    textAlign: "center",
    marginTop: "60px",
    fontSize: "1.2rem",
    color: "#7c3aed",
    fontWeight: "600",
  },
};