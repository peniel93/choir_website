"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav style={{ position: "sticky", top: 0, zIndex: 50, background: "var(--card-bg)", backdropFilter: "blur(12px)", borderBottom: "1px solid var(--glass-border)" }}>
            <div className="container flex-between" style={{ height: "70px" }}>

                {/* Brand */}
                <Link href="/">
                    <h2 style={{ color: "var(--primary-color)", margin: 0, fontSize: "1.5rem" }}>Johanan</h2>
                </Link>

                {/* Desktop Links (Hidden on mobile via CSS optionally) */}
                <div style={{ display: "flex", gap: "2rem", alignItems: "center" }} className="desktop-menu">
                    <Link href="/" style={{ color: "var(--text-primary)", fontWeight: "500" }}>Home</Link>
                    <Link href="/songs" style={{ color: "var(--text-primary)", fontWeight: "500" }}>Songs</Link>
                    <Link href="/choir" style={{ color: "var(--text-primary)", fontWeight: "500" }}>Choir</Link>
                    <Link href="/news" style={{ color: "var(--text-primary)", fontWeight: "500" }}>News</Link>

                    <button onClick={() => setIsOpen(!isOpen)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: "1.5rem", color: "var(--text-primary)" }}>
                        ☰
                    </button>
                </div>
            </div>

            {/* Hamburger Menu Dropdown */}
            <div
                style={{
                    maxHeight: isOpen ? "300px" : "0",
                    overflow: "hidden",
                    transition: "max-height 0.4s ease-in-out",
                    background: "var(--card-bg)",
                    borderBottom: isOpen ? "1px solid var(--glass-border)" : "none",
                }}
            >
                <div className="container" style={{ padding: "1.5rem" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                        <Link href="/" onClick={() => setIsOpen(false)}>Home</Link>
                        <Link href="/about" onClick={() => setIsOpen(false)}>About Us</Link>
                        <Link href="/admin/login" onClick={() => setIsOpen(false)}>Admin Portal</Link>
                        <div style={{ height: "1px", background: "var(--glass-border)", margin: "0.5rem 0" }}></div>
                        <div style={{ display: "flex", gap: "1rem" }}>
                            {/* Social Links placeholders */}
                            <a href="#" aria-label="YouTube">📺 YouTube</a>
                            <a href="#" aria-label="Telegram">📱 Telegram</a>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}
