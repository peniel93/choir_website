"use client";

import { useState, useEffect } from "react";

export default function AdminSongs() {
    const [songs, setSongs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({ title: "", lyrics: "", audioUrl: "", youtubeUrl: "", telegramLink: "" });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");

    const fetchSongs = async () => {
        try {
            const res = await fetch("/api/songs");
            if (res.ok) {
                const data = await res.json();
                setSongs(data);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSongs();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError("");

        try {
            const res = await fetch("/api/songs", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            });

            if (!res.ok) {
                const d = await res.json();
                throw new Error(d.message || "Failed to add song.");
            }

            setFormData({ title: "", lyrics: "", audioUrl: "", youtubeUrl: "", telegramLink: "" });
            fetchSongs();
        } catch (err) {
            setError(err.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm("Are you sure you want to delete this song?")) return;
        try {
            const res = await fetch(`/api/songs/${id}`, { method: "DELETE" });
            if (res.ok) fetchSongs();
            else alert("Failed to delete.");
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="animate-fade-in stagger-1">
            <h1 style={{ color: "var(--primary-color)" }}>Manage Songs</h1>
            <p style={{ color: "var(--text-secondary)" }}>Add, update, and manage the song library.</p>

            <div className="glass-panel" style={{ marginTop: "2rem", marginBottom: "4rem" }}>
                <h2>Add New Song</h2>
                {error && <div style={{ color: "#ef4444", marginBottom: "1rem" }}>{error}</div>}

                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                    <div>
                        <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "500" }}>Song Title *</label>
                        <input
                            type="text"
                            className="input-premium"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            required
                        />
                    </div>

                    <div>
                        <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "500" }}>Lyrics (Amharic)</label>
                        <textarea
                            className="input-premium"
                            style={{ minHeight: "150px", resize: "vertical" }}
                            value={formData.lyrics}
                            onChange={(e) => setFormData({ ...formData, lyrics: e.target.value })}
                        />
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1.5rem" }}>
                        <div>
                            <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "500" }}>Audio URL (Upload via storage and link here)</label>
                            <input
                                type="text"
                                className="input-premium"
                                value={formData.audioUrl}
                                onChange={(e) => setFormData({ ...formData, audioUrl: e.target.value })}
                            />
                        </div>
                        <div>
                            <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "500" }}>YouTube Video URL</label>
                            <input
                                type="text"
                                className="input-premium"
                                value={formData.youtubeUrl}
                                onChange={(e) => setFormData({ ...formData, youtubeUrl: e.target.value })}
                            />
                        </div>
                        <div>
                            <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "500" }}>Telegram Link</label>
                            <input
                                type="text"
                                className="input-premium"
                                value={formData.telegramLink}
                                onChange={(e) => setFormData({ ...formData, telegramLink: e.target.value })}
                            />
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary" disabled={isSubmitting} style={{ alignSelf: "flex-start", marginTop: "1rem" }}>
                        {isSubmitting ? "Saving..." : "Save Song"}
                    </button>
                </form>
            </div>

            <h2>Current Library</h2>
            <div style={{ display: "grid", gap: "1rem", marginTop: "1.5rem" }}>
                {songs.map(song => (
                    <div key={song.id} className="glass-panel flex-between" style={{ padding: "1.5rem" }}>
                        <div>
                            <h3 style={{ margin: "0 0 0.5rem 0", color: "var(--text-primary)" }}>{song.title}</h3>
                            <div style={{ display: "flex", gap: "1rem", fontSize: "0.9rem", color: "var(--text-secondary)" }}>
                                <span>{song.lyrics ? "📄 Lyrics Attached" : "No Lyrics"}</span>
                                <span>{song.audioUrl ? "🎵 Audio Attached" : "No Audio"}</span>
                            </div>
                        </div>
                        <div style={{ display: "flex", gap: "1rem" }}>
                            {/* Editing functionality can be triggered by setting formData and an edit ID */}
                            <button onClick={() => handleDelete(song.id)} className="btn btn-primary" style={{ background: "#ef4444" }}>
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
                {songs.length === 0 && !loading && <p>No songs found in the library.</p>}
            </div>
        </div>
    );
}
