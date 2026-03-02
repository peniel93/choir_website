import { NextResponse } from 'next/server';
import { jwtVerify } from 'jose';

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || 'fallback_secret_for_development');

export async function proxy(request) {
    const path = request.nextUrl.pathname;

    // Protect all /admin routes except /admin/login
    if (path.startsWith('/admin') && path !== '/admin/login') {
        const token = request.cookies.get('admin_session')?.value;

        if (!token) {
            return NextResponse.redirect(new URL('/admin/login', request.url));
        }

        try {
            await jwtVerify(token, JWT_SECRET);
            // Valid token, allow access
            return NextResponse.next();
        } catch (error) {
            console.error('Invalid token:', error);
            // Token is expired or invalid
            const response = NextResponse.redirect(new URL('/admin/login', request.url));
            response.cookies.delete('admin_session');
            return response;
        }
    }

    // Public API protection can be added here if needed, but per requirements, 
    // only modifications (POST/PUT/DELETE) need auth. We handle that in route handlers.

    return NextResponse.next();
}

export const config = {
    matcher: ['/admin/:path*'],
};
