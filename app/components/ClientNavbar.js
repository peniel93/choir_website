"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";

export default function ClientNavbar() {
    const pathname = usePathname();

    // Do not render the public navbar on admin routes
    if (pathname.startsWith("/admin")) {
        return null;
    }

    return <Navbar />;
}
