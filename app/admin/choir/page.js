"use client";

import { useState, useEffect } from "react";

export default function AdminChoir() {
    const [committees, setCommittees] = useState([]);
    const [loading, setLoading] = useState(true);

    // Committee Form
    const [comForm, setComForm] = useState({ cohortYear: "", description: "", previous: "", current: "" });

    // Member Form
    const [memForm, setMemForm] = useState({ name: "", role: "", photoUrl: "", joinYear: "", committeeId: "" });

    const fetchCommittees = async () => {
        try {
            const res = await fetch("/api/committees");
            if (res.ok) {
                const data = await res.json();
                setCommittees(data);
                if (data.length > 0 && !memForm.committeeId) {
                    setMemForm(prev => ({ ...prev, committeeId: data[0].id }));
                }
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCommittees();
    }, []);

    const handleCommitteeSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch("/api/committees", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(comForm)
            });
            if (res.ok) {
                setComForm({ cohortYear: "", description: "", previous: "", current: "" });
                fetchCommittees();
            } else alert("Failed to add committee.");
        } catch (err) {
            console.error(err);
        }
    };

    const handleMemberSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch("/api/members", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(memForm)
            });
            if (res.ok) {
                setMemForm({ ...memForm, name: "", role: "", photoUrl: "" });
                fetchCommittees(); // Refresh data to show new member
            } else alert("Failed to add member.");
        } catch (err) {
            console.error(err);
        }
    };

    const deleteMember = async (id) => {
        if (!confirm("Remove this member?")) return;
        try {
            await fetch(`/api/members/${id}`, { method: "DELETE" });
            fetchCommittees();
        } catch (err) { }
    };

    return (
        <div className="animate-fade-in stagger-1">
            <h1 style={{ color: "var(--primary-color)" }}>Manage Choir & Committees</h1>
            <p style={{ color: "var(--text-secondary)" }}>Create yearly committees and add members with photos to their respective cohorts.</p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", marginTop: "3rem", marginBottom: "4rem" }}>

                {/* Committee Form */}
                <div className="glass-panel">
                    <h2>Create Committee Cohort</h2>
                    <form onSubmit={handleCommitteeSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                        <input type="text" placeholder="Cohort Year (e.g. 2023-2024)" className="input-premium" required value={comForm.cohortYear} onChange={e => setComForm({ ...comForm, cohortYear: e.target.value })} />
                        <textarea placeholder="General Description of the cohort..." className="input-premium" rows="3" value={comForm.description} onChange={e => setComForm({ ...comForm, description: e.target.value })}></textarea>
                        <textarea placeholder="Previous Leaders summary..." className="input-premium" rows="2" value={comForm.previous} onChange={e => setComForm({ ...comForm, previous: e.target.value })}></textarea>
                        <textarea placeholder="Current / Present Leaders..." className="input-premium" rows="2" value={comForm.current} onChange={e => setComForm({ ...comForm, current: e.target.value })}></textarea>
                        <button type="submit" className="btn btn-primary" style={{ alignSelf: "flex-start" }}>Save Committee</button>
                    </form>
                </div>

                {/* Member Form */}
                <div className="glass-panel">
                    <h2>Add Member Profile</h2>
                    {committees.length === 0 ? (
                        <p style={{ color: "#ef4444" }}>Create a committee first to add members.</p>
                    ) : (
                        <form onSubmit={handleMemberSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                            <select className="input-premium" value={memForm.committeeId} onChange={e => setMemForm({ ...memForm, committeeId: e.target.value })} required>
                                {committees.map(c => <option key={c.id} value={c.id}>Committee: {c.cohortYear}</option>)}
                            </select>
                            <input type="text" placeholder="Full Name" className="input-premium" required value={memForm.name} onChange={e => setMemForm({ ...memForm, name: e.target.value })} />
                            <input type="text" placeholder="Role / Position" className="input-premium" required value={memForm.role} onChange={e => setMemForm({ ...memForm, role: e.target.value })} />
                            <input type="text" placeholder="Year Joined" className="input-premium" required value={memForm.joinYear} onChange={e => setMemForm({ ...memForm, joinYear: e.target.value })} />
                            <input type="text" placeholder="Photo URL (leave blank for default)" className="input-premium" value={memForm.photoUrl} onChange={e => setMemForm({ ...memForm, photoUrl: e.target.value })} />

                            <button type="submit" className="btn btn-primary" style={{ alignSelf: "flex-start" }}>Add Member</button>
                        </form>
                    )}
                </div>
            </div>

            <h2>Current Cohorts</h2>
            {loading ? <p>Loading...</p> : (
                <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                    {committees.map(c => (
                        <div key={c.id} className="glass-panel">
                            <h3 style={{ margin: "0 0 1rem 0", color: "var(--primary-color)" }}>{c.cohortYear}</h3>
                            <p>Members: {c.members?.length || 0}</p>

                            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "1rem", marginTop: "1rem" }}>
                                {c.members?.map(m => (
                                    <div key={m.id} style={{ background: "rgba(0,0,0,0.05)", padding: "1rem", borderRadius: "8px", position: "relative" }}>
                                        <button
                                            onClick={() => deleteMember(m.id)}
                                            style={{ position: "absolute", top: "5px", right: "5px", background: "#ef4444", color: "white", border: "none", borderRadius: "50%", width: "24px", height: "24px", cursor: "pointer" }}>
                                            ×
                                        </button>
                                        <strong>{m.name}</strong>
                                        <div style={{ fontSize: "0.9rem", color: "var(--text-secondary)" }}>{m.role}</div>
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
