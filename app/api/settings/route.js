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
    const settings = await prisma.appSettings.findFirst();
    return NextResponse.json(settings || { backgroundImage: null });
}

export async function POST(request) {
    const admin = await verifyAdmin(request);
    if (!admin) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

    try {
        const { backgroundImage } = await request.json();

        const existingSettings = await prisma.appSettings.findFirst();
        if (existingSettings) {
            const updated = await prisma.appSettings.update({
                where: { id: existingSettings.id },
                data: { backgroundImage }
            });
            return NextResponse.json(updated);
        } else {
            const created = await prisma.appSettings.create({
                data: { backgroundImage }
            });
            return NextResponse.json(created);
        }
    } catch (error) {
        return NextResponse.json({ message: 'Error updating settings' }, { status: 500 });
    }
}
