import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { jwtVerify } from 'jose';

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || 'fallback_secret_for_development');

async function verifyAdmin(request) {
    const token = request.cookies.get('admin_session')?.value;
    if (!token) return null;
    try {
        const { payload } = await jwtVerify(token, JWT_SECRET);
        return payload;
    } catch {
        return null;
    }
}

export async function GET() {
    try {
        const news = await prisma.notification.findMany({
            orderBy: { date: 'desc' }
        });
        return NextResponse.json(news);
    } catch (error) {
        return NextResponse.json({ message: 'Error fetching news' }, { status: 500 });
    }
}

export async function POST(request) {
    const admin = await verifyAdmin(request);
    if (!admin) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

    try {
        const { title, content, date, time, location } = await request.json();

        if (!title || !content || !date) {
            return NextResponse.json({ message: 'Title, content, and date are required' }, { status: 400 });
        }

        // Combine date component and time component for SQLite DateTime
        const dateTimeStr = time ? `${date}T${time}:00.000Z` : `${date}T00:00:00.000Z`;
        const parsedDate = new Date(dateTimeStr);

        const newNotification = await prisma.notification.create({
            data: {
                title,
                content,
                date: parsedDate,
                location
            }
        });

        return NextResponse.json(newNotification, { status: 201 });
    } catch (error) {
        return NextResponse.json({ message: 'Error posting news' }, { status: 500 });
    }
}
