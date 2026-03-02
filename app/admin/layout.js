"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AdminLayout({ children }) {
    const router = useRouter();

    const handleLogout = async () => {
        await fetch("/api/auth/logout", { method: "POST" });
        router.push("/admin/login");
    };

    return (
        <div style={{ display: "flex", minHeight: "100vh" }}>
            {/* Sidebar */}
            <aside
                className="glass-panel"
                style={{
                    width: "250px",
                    borderRadius: "0",
                    borderTop: "none",
                    borderBottom: "none",
                    borderLeft: "none",
                    display: "flex",
                    flexDirection: "column",
                    position: "fixed",
                    height: "100vh",
                    padding: "2rem"
                }}
            >
                <h2 style={{ marginBottom: "2rem", color: "var(--primary-color)" }}>Johanan Admin</h2>

                <nav style={{ display: "flex", flexDirection: "column", gap: "1rem", flex: 1 }}>
                    <Link href="/admin/dashboard" className="btn btn-secondary" style={{ justifyContent: "flex-start" }}>Dashboard</Link>
                    <Link href="/admin/songs" className="btn btn-secondary" style={{ justifyContent: "flex-start" }}>Manage Songs</Link>
                    <Link href="/admin/choir" className="btn btn-secondary" style={{ justifyContent: "flex-start" }}>Choir Members</Link>
                    <Link href="/admin/news" className="btn btn-secondary" style={{ justifyContent: "flex-start" }}>News & Appts</Link>
                    <Link href="/admin/settings" className="btn btn-secondary" style={{ justifyContent: "flex-start" }}>Site & Admins</Link>
                </nav>

                <button onClick={handleLogout} className="btn btn-primary" style={{ marginTop: "auto" }}>
                    Logout
                </button>
            </aside>

            {/* Main Content Area */}
            <main style={{ flex: 1, padding: "3rem", marginLeft: "250px" }}>
                {children}
            </main>
        </div>
    );
}
