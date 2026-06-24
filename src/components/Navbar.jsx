import { useState, useEffect, useRef } from "react";
import loveSong from "../assets/music/love-song.mp3"; // Change file name if needed
import useIsMobile from "../hooks/useIsMobile";

export default function Navbar() {
  const [musicToggle, setMusicToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isMobile = useIsMobile();

  const audioRef = useRef(new Audio(loveSong));

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    audioRef.current.loop = true;
    audioRef.current.volume = 0.5;

    return () => {
      window.removeEventListener("scroll", handleScroll);
      audioRef.current.pause();
    };
  }, []);

  const handleMusic = async () => {
    try {
      if (!musicToggle) {
        await audioRef.current.play();
        setMusicToggle(true);
      } else {
        audioRef.current.pause();
        setMusicToggle(false);
      }
    } catch (error) {
      console.error("Audio Error:", error);
    }
  };

  const scrollToSection = (id) => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      style={{
        ...styles.navbar,
        ...(scrolled ? styles.navbarScrolled : {}),
      }}
    >
      <div style={{ ...styles.container, padding: isMobile ? "14px 18px" : "18px 40px" }}>
        {/* Logo */}
        <div
          style={{
            ...styles.logo,
            color: scrolled ? "#6d28d9" : "#ffffff",
          }}
          onClick={() => scrollToSection("hero")}
        >
          Yazh555🖤
        </div>

        {/* Navigation */}
        <div style={{ ...styles.navLinks, width: isMobile ? "100%" : "auto", justifyContent: isMobile ? "center" : "center" }}>
          {[
            ["hero", "Home"],
            ["about", "About"],
            ["timeline", "Story"],
            ["gallery", "Gallery"],
            ["reasons", "Reasons"],
            ["letter", "Letter"],
          ].map(([id, label]) => (
            <button
              key={id}
              style={{
                ...styles.link,
                color: scrolled ? "#6d28d9" : "#ffffff",
                fontSize: isMobile ? "0.9rem" : "1rem",
                padding: isMobile ? "8px 10px" : "10px 16px",
              }}
              onClick={() => scrollToSection(id)}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Music Button */}
        <button
          style={{
            ...styles.musicButton,
            background: musicToggle
              ? "linear-gradient(135deg,#9333ea,#c084fc)"
              : "linear-gradient(135deg,#7c3aed,#a855f7)",
            width: isMobile ? "100%" : "auto",
            padding: isMobile ? "12px 16px" : "12px 22px",
          }}
          onClick={handleMusic}
        >
          {musicToggle
            ? "🎵 Playing For Yazhini"
            : "🎵 Play Our Song"}
        </button>
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    zIndex: 1000,
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
    transition: "all 0.4s ease",
  },

  navbarScrolled: {
    background: "rgba(255,255,255,0.95)",
    boxShadow: "0 5px 25px rgba(0,0,0,0.08)",
    borderBottom: "1px solid rgba(0,0,0,0.05)",
  },

  container: {
    maxWidth: "1400px",
    margin: "0 auto",
    padding: "18px 40px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "15px",
  },

  logo: {
    fontSize: "1.7rem",
    fontWeight: "700",
    cursor: "pointer",
    transition: "0.3s",
  },

  navLinks: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "8px",
  },

  link: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
    fontSize: "1rem",
    fontWeight: "600",
    padding: "10px 16px",
    borderRadius: "12px",
    transition: "all 0.3s ease",
  },

  musicButton: {
    border: "none",
    outline: "none",
    padding: "12px 22px",
    borderRadius: "50px",
    color: "#ffffff",
    fontWeight: "700",
    cursor: "pointer",
    boxShadow: "0 10px 25px rgba(124,58,237,0.35)",
    transition: "all 0.3s ease",
  },
};