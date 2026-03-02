"use client";

export default function AdminDashboard() {
    return (
        <div className="animate-fade-in stagger-1">
            <h1 style={{ color: "var(--primary-color)" }}>Welcome to the Admin Dashboard</h1>
            <p style={{ color: "var(--text-secondary)", fontSize: "1.1rem" }}>
                Manage Johanan Songs, Choir Members, and Application Settings from here.
            </p>

            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: "2rem",
                marginTop: "3rem"
            }}>
                <div className="glass-panel">
                    <h3>Total Songs</h3>
                    <p style={{ fontSize: "2.5rem", fontWeight: "bold", color: "var(--primary-color)" }}>0</p>
                </div>

                <div className="glass-panel">
                    <h3>Choir Members</h3>
                    <p style={{ fontSize: "2.5rem", fontWeight: "bold", color: "var(--secondary-color)" }}>0</p>
                </div>

                <div className="glass-panel">
                    <h3>Recent Notifications</h3>
                    <p style={{ fontSize: "2.5rem", fontWeight: "bold", color: "var(--text-primary)" }}>0</p>
                </div>
            </div>
        </div>
    );
}
