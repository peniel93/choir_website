import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { jwtVerify } from 'jose';

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || 'fallback_secret_for_development');

// Verify token helper
async function verifyAdmin(request) {
    const token = request.cookies.get('admin_session')?.value;
    if (!token) return null;
    try {
        const { payload } = await jwtVerify(token, JWT_SECRET);
        return payload; // { userId, username, role }
    } catch {
        return null;
    }
}

export async function GET() {
    try {
        const songs = await prisma.song.findMany({
            orderBy: { createdAt: 'desc' }
        });
        return NextResponse.json(songs);
    } catch (error) {
        return NextResponse.json({ message: 'Error fetching songs' }, { status: 500 });
    }
}

export async function POST(request) {
    const admin = await verifyAdmin(request);
    if (!admin) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

    try {
        const { title, lyrics, audioUrl, youtubeUrl, telegramLink } = await request.json();

        if (!title) {
            return NextResponse.json({ message: 'Title is required' }, { status: 400 });
        }

        const newSong = await prisma.song.create({
            data: {
                title,
                lyrics,
                audioUrl,
                youtubeUrl,
                telegramLink
            }
        });

        return NextResponse.json(newSong, { status: 201 });
    } catch (error) {
        return NextResponse.json({ message: 'Error creating song' }, { status: 500 });
    }
}
