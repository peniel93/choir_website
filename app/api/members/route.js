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

export async function POST(request) {
    const admin = await verifyAdmin(request);
    if (!admin) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

    try {
        const { name, role, photoUrl, joinYear, committeeId } = await request.json();

        if (!name || !role || !joinYear || !committeeId) {
            return NextResponse.json({ message: 'Missing required fields' }, { status: 400 });
        }

        const newMember = await prisma.member.create({
            data: { name, role, photoUrl, joinYear, committeeId }
        });

        return NextResponse.json(newMember, { status: 201 });
    } catch (error) {
        return NextResponse.json({ message: 'Error creating member' }, { status: 500 });
    }
}
