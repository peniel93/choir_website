"use client";

import { useState, useEffect } from "react";

export default function AdminNews() {
    const [news, setNews] = useState([]);
    const [formData, setFormData] = useState({ title: "", content: "", date: "", time: "", location: "" });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const fetchNews = async () => {
        try {
            const res = await fetch("/api/news");
            if (res.ok) setNews(await res.json());
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchNews();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const res = await fetch("/api/news", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            });
            if (res.ok) {
                setFormData({ title: "", content: "", date: "", time: "", location: "" });
                fetchNews();
            } else alert("Failed to post news.");
        } catch (err) {
            console.error(err);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm("Delete this notification?")) return;
        try {
            const res = await fetch(`/api/news/${id}`, { method: "DELETE" });
            if (res.ok) fetchNews();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="animate-fade-in stagger-1">
            <h1 style={{ color: "var(--primary-color)" }}>News & Appointments</h1>
            <p style={{ color: "var(--text-secondary)" }}>Publish announcements and upcoming events to the members.</p>

            <div className="glass-panel" style={{ marginTop: "3rem", marginBottom: "4rem" }}>
                <h2>Post New Announcement</h2>

                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                    <div>
                        <label style={{ display: "block", marginBottom: "0.5rem" }}>Title / Headline *</label>
                        <input type="text" className="input-premium" required value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} />
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
                        <div>
                            <label style={{ display: "block", marginBottom: "0.5rem" }}>Date *</label>
                            <input type="date" className="input-premium" required value={formData.date} onChange={e => setFormData({ ...formData, date: e.target.value })} />
                        </div>
                        <div>
                            <label style={{ display: "block", marginBottom: "0.5rem" }}>Time</label>
                            <input type="time" className="input-premium" value={formData.time} onChange={e => setFormData({ ...formData, time: e.target.value })} />
                        </div>
                    </div>

                    <div>
                        <label style={{ display: "block", marginBottom: "0.5rem" }}>Location</label>
                        <input type="text" className="input-premium" placeholder="Where is it taking place?" value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })} />
                    </div>

                    <div>
                        <label style={{ display: "block", marginBottom: "0.5rem" }}>Main Content *</label>
                        <textarea className="input-premium" style={{ minHeight: "150px" }} required value={formData.content} onChange={e => setFormData({ ...formData, content: e.target.value })} />
                    </div>

                    <button type="submit" className="btn btn-primary" disabled={isSubmitting} style={{ alignSelf: "flex-start", marginTop: "1rem" }}>
                        {isSubmitting ? "Posting..." : "Post Announcement"}
                    </button>
                </form>
            </div>

            <h2>Published News</h2>
            <div style={{ display: "grid", gap: "1.5rem", marginTop: "1.5rem" }}>
                {news.map(item => {
                    const d = new Date(item.date);
                    return (
                        <div key={item.id} className="glass-panel" style={{ padding: "1.5rem" }}>
                            <div className="flex-between">
                                <div>
                                    <h3 style={{ margin: "0 0 0.5rem 0", color: "var(--primary-color)" }}>{item.title}</h3>
                                    <div style={{ fontSize: "0.9rem", color: "var(--text-secondary)" }}>
                                        {d.toLocaleDateString()} {d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • {item.location || "No specified location"}
                                    </div>
                                </div>
                                <button onClick={() => handleDelete(item.id)} className="btn btn-secondary" style={{ background: "#ef4444", color: "white", border: "none" }}>
                                    Delete
                                </button>
                            </div>
                            <p style={{ marginTop: "1rem", color: "var(--text-primary)" }}>{item.content}</p>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
