"use client";

import { useState, useEffect } from "react";

export default function ChoirPage() {
    const [committees, setCommittees] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // In a real application, fetch from /api/committees. 
        // Simulating the structure based on Prisma models.
        const fetchChoir = async () => {
            try {
                const res = await fetch("/api/committees");
                if (res.ok) {
                    const data = await res.json();
                    setCommittees(data);
                }
            } catch (err) {
                console.error("Failed to load choir members", err);
            } finally {
                setLoading(false);
            }
        };
        fetchChoir();
    }, []);

    // Compute total dynamic member count
    const totalMembers = committees.reduce((sum, c) => sum + (c.members?.length || 0), 0);

    return (
        <div className="container" style={{ padding: "4rem 1.5rem" }}>
            <div style={{ textAlign: "center", marginBottom: "4rem" }} className="animate-fade-in">
                <h1 style={{ color: "var(--primary-color)", fontSize: "3rem" }}>All Choir Members</h1>
                <p style={{ color: "var(--text-secondary)", fontSize: "1.2rem", maxWidth: "600px", margin: "0 auto" }}>
                    Meet the dedicated committees and members who serve Johanan Songs through the years.
                </p>

                <div style={{ marginTop: "2rem", display: "inline-block" }} className="glass-panel">
                    <h2 style={{ fontSize: "1.5rem", margin: 0 }}>Total Registered Members</h2>
                    <p style={{ fontSize: "3rem", fontWeight: "bold", color: "var(--secondary-color)", margin: 0 }}>
                        {totalMembers}
                    </p>
                </div>
            </div>

            {loading ? (
                <div className="flex-center" style={{ minHeight: "200px" }}>
                    <p style={{ fontSize: "1.2rem", color: "var(--text-secondary)" }}>Loading profiles...</p>
                </div>
            ) : committees.length === 0 ? (
                <div className="glass-panel" style={{ textAlign: "center", padding: "3rem" }}>
                    <h3>No Committees Found</h3>
                    <p style={{ color: "var(--text-secondary)" }}>Admins haven't added any choir committees yet.</p>
                </div>
            ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "4rem" }}>
                    {committees.map((committee, index) => (
                        <div key={committee.id} className={`glass-panel animate-fade-in stagger-${(index % 3) + 1}`}>
                            <div style={{ borderBottom: "1px solid var(--glass-border)", paddingBottom: "1.5rem", marginBottom: "2rem" }}>
                                <h2 style={{ color: "var(--primary-color)", fontSize: "2rem", marginBottom: "0.5rem" }}>
                                    Committee of {committee.cohortYear}
                                </h2>
                                <p style={{ fontSize: "1.1rem" }}>{committee.description}</p>

                                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem", marginTop: "1rem" }}>
                                    <div style={{ background: "rgba(0,0,0,0.05)", padding: "1rem", borderRadius: "8px" }}>
                                        <h4 style={{ margin: "0 0 0.5rem 0", color: "var(--text-primary)" }}>Previous Leaders</h4>
                                        <p style={{ margin: 0, fontSize: "0.95rem" }}>{committee.previous || "N/A"}</p>
                                    </div>
                                    <div style={{ background: "rgba(0,0,0,0.05)", padding: "1rem", borderRadius: "8px" }}>
                                        <h4 style={{ margin: "0 0 0.5rem 0", color: "var(--text-primary)" }}>Current Leaders</h4>
                                        <p style={{ margin: 0, fontSize: "0.95rem" }}>{committee.current || "N/A"}</p>
                                    </div>
                                </div>
                            </div>

                            <h3 style={{ marginBottom: "1.5rem" }}>Members ({committee.members?.length || 0})</h3>
                            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "2rem" }}>
                                {committee.members?.map((member) => (
                                    <div key={member.id} style={{ textAlign: "center" }}>
                                        <div style={{
                                            width: "120px",
                                            height: "120px",
                                            borderRadius: "50%",
                                            overflow: "hidden",
                                            margin: "0 auto 1rem auto",
                                            border: "3px solid var(--primary-color)",
                                            boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                                            background: "var(--glass-border)"
                                        }}>
                                            <img
                                                src={member.photoUrl || "/default-avatar.png"}
                                                alt={member.name}
                                                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200' }}
                                            />
                                        </div>
                                        <h4 style={{ margin: "0 0 0.2rem 0", fontSize: "1.1rem" }}>{member.name}</h4>
                                        <p style={{ margin: 0, color: "var(--secondary-color)", fontWeight: "500" }}>{member.role}</p>
                                        <p style={{ margin: "0.2rem 0 0 0", color: "var(--text-secondary)", fontSize: "0.85rem" }}>Joined: {member.joinYear}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
