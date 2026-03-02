"use client";

import { useState, useEffect } from "react";

export default function NewsPage() {
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulated fetch from /api/news
        const fetchNews = async () => {
            try {
                const res = await fetch("/api/news");
                if (res.ok) {
                    const data = await res.json();
                    setNews(data);
                }
            } catch (err) {
                console.error("Failed to load news", err);
            } finally {
                setLoading(false);
            }
        };
        fetchNews();
    }, []);

    return (
        <div className="container" style={{ padding: "4rem 1.5rem" }}>
            <div style={{ textAlign: "center", marginBottom: "4rem" }} className="animate-fade-in">
                <h1 style={{ color: "var(--primary-color)", fontSize: "3rem" }}>News & Notifications</h1>
                <p style={{ color: "var(--text-secondary)", fontSize: "1.2rem", maxWidth: "600px", margin: "0 auto" }}>
                    Stay up to date with the latest appointments, events, and important messages from the admins.
                </p>
            </div>

            {loading ? (
                <div className="flex-center" style={{ minHeight: "200px" }}>
                    <p style={{ fontSize: "1.2rem", color: "var(--text-secondary)" }}>Loading notifications...</p>
                </div>
            ) : news.length === 0 ? (
                <div className="glass-panel" style={{ textAlign: "center", padding: "3rem" }}>
                    <h3>No Updates Available</h3>
                    <p style={{ color: "var(--text-secondary)" }}>There are currently no active appointments or news posted.</p>
                </div>
            ) : (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "2rem" }}>
                    {news.map((item, i) => {
                        const dateObj = new Date(item.date);

                        return (
                            <div key={item.id} className={`glass-panel animate-fade-in stagger-${(i % 3) + 1}`} style={{ position: "relative", overflow: "hidden" }}>
                                {/* Decorative Side Bar */}
                                <div style={{ position: "absolute", top: 0, left: 0, bottom: 0, width: "6px", background: "var(--primary-color)" }}></div>

                                <h2 style={{ fontSize: "1.5rem", marginTop: 0 }}>{item.title}</h2>
                                <div style={{ color: "var(--secondary-color)", fontWeight: "600", marginBottom: "1rem", display: "flex", flexWrap: "wrap", gap: "1rem" }}>
                                    <span>📅 {dateObj.toLocaleDateString()}</span>
                                    <span>🕒 {dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                </div>

                                {item.location && (
                                    <p style={{ fontWeight: "500", marginTop: "0", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                        📍 {item.location}
                                    </p>
                                )}

                                <p style={{ lineHeight: "1.7", color: "var(--text-secondary)" }}>
                                    {item.content}
                                </p>

                                <div style={{ marginTop: "1.5rem", fontSize: "0.85rem", color: "var(--text-secondary)", textAlign: "right" }}>
                                    Posted: {new Date(item.createdAt).toLocaleDateString()}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
