export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <h2 style={styles.title}>
          Thank You, Yazhini 💜
        </h2>

        <p style={styles.message}>
          Thank you for every smile, every conversation,
          every memory, and every beautiful moment
          we have shared together.
        </p>

        <p style={styles.message}>
          From our first chat on May 25, 2025,
          to all the memories we've created,
          you have become one of the most special
          people in my life.
        </p>

        <div style={styles.quoteBox}>
          <h3 style={styles.quote}>
            "You are my favorite notification,
            my favorite memory,
            and my favorite person." ❤️
          </h3>
        </div>

        <div style={styles.heart}>
          💜
        </div>

        <p style={styles.sign}>
          Forever Yours,
        </p>

        <h2 style={styles.name}>
          Jay ❤️
        </h2>

        <div style={styles.bottom}>
          Made with ❤️ exclusively for Yazhini
        </div>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    padding: "120px 20px",
    background:
      "linear-gradient(135deg,#581c87,#7c3aed,#a855f7)",
    color: "#fff",
    textAlign: "center",
  },

  container: {
    maxWidth: "900px",
    margin: "0 auto",
  },

  title: {
    fontSize: "4rem",
    marginBottom: "30px",
    fontWeight: "700",
  },

  message: {
    fontSize: "1.2rem",
    lineHeight: "2",
    marginBottom: "20px",
    opacity: 0.95,
  },

  quoteBox: {
    marginTop: "50px",
    marginBottom: "50px",
    padding: "40px",
    background: "rgba(255,255,255,0.12)",
    borderRadius: "30px",
    backdropFilter: "blur(15px)",
    border: "1px solid rgba(255,255,255,0.2)",
  },

  quote: {
    fontSize: "1.8rem",
    lineHeight: "1.8",
    margin: 0,
    fontStyle: "italic",
  },

  heart: {
    fontSize: "4rem",
    marginBottom: "20px",
    animation: "pulse 2s infinite",
  },

  sign: {
    fontSize: "1.2rem",
    opacity: 0.9,
    marginBottom: "10px",
  },

  name: {
    fontSize: "2.5rem",
    marginBottom: "40px",
  },

  bottom: {
    borderTop: "1px solid rgba(255,255,255,0.2)",
    paddingTop: "25px",
    opacity: 0.8,
    fontSize: "0.95rem",
  },
};