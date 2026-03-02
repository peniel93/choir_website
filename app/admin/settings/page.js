"use client";

import { useState, useEffect } from "react";

export default function AdminSettings() {
    const [backgroundImage, setBackgroundImage] = useState("");
    const [admins, setAdmins] = useState([]);
    const [adminForm, setAdminForm] = useState({ username: "", password: "" });
    const [savingBg, setSavingBg] = useState(false);
    const [savingAdmin, setSavingAdmin] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");

    const fetchData = async () => {
        try {
            const [settingsRes, adminsRes] = await Promise.all([
                fetch("/api/settings"),
                fetch("/api/admins")
            ]);

            if (settingsRes.ok) {
                const settings = await settingsRes.json();
                setBackgroundImage(settings.backgroundImage || "");
            }

            if (adminsRes.ok) {
                setAdmins(await adminsRes.json());
            }
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleBgSubmit = async (e) => {
        e.preventDefault();
        setSavingBg(true);
        try {
            const res = await fetch("/api/settings", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ backgroundImage })
            });
            if (res.ok) alert("Background image saved. Refresh to see changes across the app.");
            else alert("Failed to save background image.");
        } catch (err) {
            console.error(err);
        } finally {
            setSavingBg(false);
        }
    };

    const handleAdminSubmit = async (e) => {
        e.preventDefault();
        setSavingAdmin(true);
        setErrorMsg("");

        try {
            const res = await fetch("/api/admins", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(adminForm)
            });
            if (res.ok) {
                setAdminForm({ username: "", password: "" });
                fetchData(); // Refresh admin list
            } else {
                const d = await res.json();
                setErrorMsg(d.message || "Failed to promote admin (Are you the Main Admin?).");
            }
        } catch (err) {
            console.error(err);
            setErrorMsg("An error occurred. Check your permissions.");
        } finally {
            setSavingAdmin(false);
        }
    };

    const handleImageFile = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setBackgroundImage(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="animate-fade-in stagger-1">
            <h1 style={{ color: "var(--primary-color)" }}>Site Settings & Admins</h1>
            <p style={{ color: "var(--text-secondary)" }}>Manage the visual identity of the app and promote partner admins.</p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "2rem", marginTop: "3rem" }}>

                {/* Background Image Settings */}
                <div className="glass-panel">
                    <h2>Application Background</h2>
                    <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginBottom: "1.5rem" }}>
                        Upload an image to replace the default gradient background across the application.
                    </p>

                    <form onSubmit={handleBgSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                        <div>
                            <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "500" }}>Select Image</label>
                            <input type="file" accept="image/*" className="input-premium" onChange={handleImageFile} />
                        </div>

                        <div style={{ textAlign: "center", margin: "1rem 0" }}>
                            <p style={{ margin: "0 0 0.5rem 0", color: "var(--text-secondary)" }}>OR Provide an Image URL</p>
                            <input type="url" className="input-premium" placeholder="https://example.com/bg.jpg" value={backgroundImage.startsWith("data:") ? "" : backgroundImage} onChange={e => setBackgroundImage(e.target.value)} />
                        </div>

                        {backgroundImage && (
                            <div style={{ height: "150px", borderRadius: "12px", border: "2px solid var(--primary-color)", backgroundImage: `url(${backgroundImage})`, backgroundSize: "cover", backgroundPosition: "center", marginBottom: "1rem" }} />
                        )}

                        <button type="submit" className="btn btn-primary" disabled={savingBg}>
                            {savingBg ? "Saving..." : "Save Background"}
                        </button>
                    </form>
                </div>

                {/* Admin Promotion */}
                <div className="glass-panel">
                    <h2>Promote Partner Admins</h2>
                    <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginBottom: "1rem" }}>
                        Main Admin capability: Grant usernames and passwords to new partner admins to help post content.
                    </p>

                    {errorMsg && <div style={{ color: "#ef4444", marginBottom: "1rem" }}>{errorMsg}</div>}

                    <form onSubmit={handleAdminSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                        <input type="text" placeholder="New Admin Username" className="input-premium" required value={adminForm.username} onChange={e => setAdminForm({ ...adminForm, username: e.target.value })} />
                        <input type="text" placeholder="New Admin Password" className="input-premium" required value={adminForm.password} onChange={e => setAdminForm({ ...adminForm, password: e.target.value })} />

                        <button type="submit" className="btn btn-primary" disabled={savingAdmin}>
                            {savingAdmin ? "Creating..." : "Create Admin Access"}
                        </button>
                    </form>

                    <div style={{ marginTop: "2rem" }}>
                        <h3 style={{ borderBottom: "1px solid var(--glass-border)", paddingBottom: "0.5rem" }}>Current Admins</h3>
                        {admins.length === 0 ? (
                            <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)" }}>List unavailable or you lack MAIN_ADMIN permissions.</p>
                        ) : (
                            <ul style={{ listStyle: "none", padding: 0, marginTop: "1rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                                {admins.map(a => (
                                    <li key={a.id} style={{ display: "flex", justifyContent: "space-between", background: "rgba(0,0,0,0.05)", padding: "0.75rem", borderRadius: "8px" }}>
                                        <span><strong>{a.username}</strong></span>
                                        <span style={{ fontSize: "0.85rem", background: "var(--primary-color)", color: "white", padding: "2px 8px", borderRadius: "12px" }}>{a.role}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
}
