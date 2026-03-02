"use client";

import { useState, useEffect } from "react";

export default function SongsPage() {
    const [songs, setSongs] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // In a real app, this fetches from the /api/songs route.
        // Simulating delay for premium UI feel.
        const fetchSongs = async () => {
            try {
                const res = await fetch("/api/songs");
                if (res.ok) {
                    const data = await res.json();
                    setSongs(data);
                }
            } catch (err) {
                console.error("Failed to load songs", err);
            } finally {
                setLoading(false);
            }
        };
        fetchSongs();
    }, []);

    // Filter by Amharic or English title
    const filteredSongs = songs.filter((s) =>
        s.title.toLowerCase().includes(search.toLowerCase()) ||
        (s.lyrics && s.lyrics.includes(search))
    );

    const handlePrint = (lyrics) => {
        // A more sophisticated print can open a new window and print only lyrics
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
      <html>
        <head><title>Print Lyrics</title></head>
        <body style="font-family: sans-serif; padding: 20px;">
          <pre style="white-space: pre-wrap; font-size: 1.2rem;">${lyrics}</pre>
        </body>
      </html>
    `);
        printWindow.document.close();
        printWindow.print();
    };

    const shareSong = async (song) => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: song.title,
                    text: `Check out this song: ${song.title}`,
                    url: window.location.href,
                });
            } catch (err) {
                console.log('Error sharing:', err);
            }
        } else {
            alert("Sharing is not supported on this browser.");
        }
    };

    return (
        <div className="container" style={{ padding: "4rem 1.5rem" }}>
            <div style={{ textAlign: "center", marginBottom: "3rem" }} className="animate-fade-in">
                <h1 style={{ color: "var(--primary-color)", fontSize: "2.5rem" }}>Johanan Songs Library</h1>
                <p style={{ color: "var(--text-secondary)", fontSize: "1.1rem" }}>
                    Explore, listen, and share our Amharic song collection.
                </p>

                <input
                    type="text"
                    placeholder="Search songs... (አማርኛ ይፈልጉ)"
                    className="input-premium"
                    style={{ maxWidth: "500px", marginTop: "2rem", fontSize: "1.1rem" }}
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {loading ? (
                <div className="flex-center" style={{ minHeight: "200px" }}>
                    <p style={{ fontSize: "1.2rem", color: "var(--text-secondary)" }}>Loading songs...</p>
                </div>
            ) : filteredSongs.length === 0 ? (
                <div className="glass-panel" style={{ textAlign: "center", padding: "3rem" }}>
                    <h3>No songs found</h3>
                    <p style={{ color: "var(--text-secondary)" }}>No songs match your search criteria yet.</p>
                </div>
            ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
                    {filteredSongs.map((song) => (
                        <div key={song.id} className="glass-panel animate-fade-in stagger-1">
                            <div className="flex-between" style={{ flexWrap: "wrap", gap: "1rem" }}>
                                <h2 style={{ fontSize: "1.8rem", margin: 0 }}>{song.title}</h2>
                                <div style={{ display: "flex", gap: "0.5rem" }}>
                                    <button onClick={() => shareSong(song)} className="btn btn-secondary">Share 🔗</button>
                                    {song.lyrics && (
                                        <button onClick={() => handlePrint(song.lyrics)} className="btn btn-secondary">Print 🖨️</button>
                                    )}
                                </div>
                            </div>

                            {song.audioUrl && (
                                <div style={{ marginTop: "1.5rem" }}>
                                    <audio controls style={{ width: "100%", borderRadius: "8px" }} src={song.audioUrl}>
                                        Your browser does not support the audio element.
                                    </audio>
                                    <a href={song.audioUrl} download className="btn btn-secondary" style={{ marginTop: "0.5rem", display: "inline-block" }}>
                                        Download Audio ⬇️
                                    </a>
                                </div>
                            )}

                            {song.lyrics && (
                                <div style={{ marginTop: "2rem", background: "rgba(0,0,0,0.03)", padding: "1.5rem", borderRadius: "8px", border: "1px solid var(--glass-border)" }}>
                                    <pre style={{ whiteSpace: "pre-wrap", fontFamily: "inherit", fontSize: "1.1rem", lineHeight: "1.8" }}>
                                        {song.lyrics}
                                    </pre>
                                    {/* Download lyrics as txt */}
                                    <a
                                        href={`data:text/plain;charset=utf-8,${encodeURIComponent(song.lyrics)}`}
                                        download={`${song.title}_lyrics.txt`}
                                        className="btn btn-secondary"
                                        style={{ marginTop: "1rem", display: "inline-block" }}
                                    >
                                        Download Lyrics ⬇️
                                    </a>
                                </div>
                            )}

                            <div style={{ display: "flex", gap: "1rem", marginTop: "1.5rem" }}>
                                {song.youtubeUrl && (
                                    <a href={song.youtubeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ background: "#ef4444" }}>
                                        Watch on YouTube 📺
                                    </a>
                                )}
                                {song.telegramLink && (
                                    <a href={song.telegramLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ background: "#3b82f6" }}>
                                        Join Telegram 📱
                                    </a>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
