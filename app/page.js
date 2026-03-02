"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showVerse, setShowVerse] = useState(false);

  // Static carousel images (will be dynamic based on AppSettings later ideally)
  const slides = [
    { id: 1, src: "https://images.unsplash.com/photo-1510525009512-ad7fc13eefab?auto=format&fit=crop&q=80&w=2000", title: "Worship in Spirit", desc: "Experience the joy of spiritual songs." },
    { id: 2, src: "https://images.unsplash.com/photo-1438283173091-5dbf5c5a3206?auto=format&fit=crop&q=80&w=2000", title: "Join Our Choir", desc: "A harmonious family in Christ." },
    { id: 3, src: "https://images.unsplash.com/photo-1525926477800-7a3b10316ac6?auto=format&fit=crop&q=80&w=2000", title: "Amharic Lyrics", desc: "Sing along with native texts and audio." },
  ];

  const dailyVerse = {
    text: "እግዚአብሔር ብርሃኔና መድኃኒቴ ነው፤ የሚያስፈራኝ ማን ነው? (መዝሙር 27:1)",
    reference: "Psalm 27:1"
  };

  useEffect(() => {
    // Auto-advance carousel
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  useEffect(() => {
    // Show daily verse popup with delay
    const verseTimer = setTimeout(() => setShowVerse(true), 2000);
    return () => clearTimeout(verseTimer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div>
      {/* Hero Carousel Segment */}
      <section style={{ position: "relative", height: "80vh", overflow: "hidden" }}>
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            style={{
              position: "absolute",
              inset: 0,
              opacity: index === currentSlide ? 1 : 0,
              transition: "opacity 1s ease-in-out",
              backgroundImage: `url(${slide.src})`,
              backgroundSize: "cover",
              backgroundPosition: "center"
            }}
          >
            {/* Overlay */}
            <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)" }}></div>

            <div className="container flex-center" style={{ height: "100%", position: "relative", zIndex: 10 }}>
              <div style={{ textAlign: "center", color: "white" }} className={index === currentSlide ? "animate-fade-in" : ""}>
                <h1 style={{ fontSize: "3.5rem", marginBottom: "1rem" }}>{slide.title}</h1>
                <p style={{ fontSize: "1.5rem", marginBottom: "2rem" }}>{slide.desc}</p>
                <Link href="/songs" className="btn btn-primary" style={{ fontSize: "1.1rem", padding: "1rem 2rem" }}>
                  Explore Songs
                </Link>
              </div>
            </div>
          </div>
        ))}

        {/* Carousel Controls */}
        <button onClick={prevSlide} style={{ position: "absolute", top: "50%", left: "20px", transform: "translateY(-50%)", background: "rgba(255,255,255,0.2)", color: "white", border: "none", borderRadius: "50%", width: "50px", height: "50px", fontSize: "1.5rem", cursor: "pointer", zIndex: 20 }}>
          ❮
        </button>
        <button onClick={nextSlide} style={{ position: "absolute", top: "50%", right: "20px", transform: "translateY(-50%)", background: "rgba(255,255,255,0.2)", color: "white", border: "none", borderRadius: "50%", width: "50px", height: "50px", fontSize: "1.5rem", cursor: "pointer", zIndex: 20 }}>
          ❯
        </button>
      </section>

      {/* Main Content Areas */}
      <section className="container" style={{ padding: "5rem 1.5rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem" }}>
          <div className="glass-panel" style={{ textAlign: "center" }}>
            <h2>Discover Lyrics</h2>
            <p style={{ marginBottom: "1.5rem", color: "var(--text-secondary)" }}>Search and view Amharic song lyrics alongside audio tracks and videos.</p>
            <Link href="/songs" className="btn btn-secondary">View Songs</Link>
          </div>
          <div className="glass-panel" style={{ textAlign: "center" }}>
            <h2>Our Choir</h2>
            <p style={{ marginBottom: "1.5rem", color: "var(--text-secondary)" }}>Meet the dedicated members and committees serving the church.</p>
            <Link href="/choir" className="btn btn-secondary">Meet the Choir</Link>
          </div>
          <div className="glass-panel" style={{ textAlign: "center" }}>
            <h2>News & Updates</h2>
            <p style={{ marginBottom: "1.5rem", color: "var(--text-secondary)" }}>Stay informed with the latest appointments and announcements.</p>
            <Link href="/news" className="btn btn-secondary">Read News</Link>
          </div>
        </div>
      </section>

      {/* Daily Bible Verse Popup */}
      {showVerse && (
        <div style={{ position: "fixed", bottom: "30px", right: "30px", zIndex: 100, maxWidth: "350px", animation: "fadeIn 0.5s ease-out" }} className="glass-panel">
          <button
            onClick={() => setShowVerse(false)}
            style={{ position: "absolute", top: "10px", right: "15px", background: "none", border: "none", fontSize: "1.2rem", cursor: "pointer", color: "var(--text-secondary)" }}
          >
            ×
          </button>
          <h4 style={{ color: "var(--primary-color)", margin: "0 0 10px 0" }}>Daily Verse</h4>
          <p style={{ fontSize: "1.1rem", fontStyle: "italic", marginBottom: "5px" }}>"{dailyVerse.text}"</p>
        </div>
      )}
    </div>
  );
}
