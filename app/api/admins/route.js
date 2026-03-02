import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { jwtVerify } from 'jose';

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || 'fallback_secret_for_development');

async function verifyMainAdmin(request) {
    const token = request.cookies.get('admin_session')?.value;
    if (!token) return null;
    try {
        const { payload } = await jwtVerify(token, JWT_SECRET);
        if (payload.role !== 'MAIN_ADMIN') return null;
        return payload;
    } catch {
        return null;
    }
}

export async function GET(request) {
    const admin = await verifyMainAdmin(request);
    if (!admin) return NextResponse.json({ message: 'Unauthorized. Main Admin only.' }, { status: 401 });

    const admins = await prisma.user.findMany({
        select: { id: true, username: true, role: true, createdAt: true }
    });
    return NextResponse.json(admins);
}

export async function POST(request) {
    const admin = await verifyMainAdmin(request);
    if (!admin) return NextResponse.json({ message: 'Unauthorized. Main Admin only.' }, { status: 401 });

    try {
        const { username, password } = await request.json();

        if (!username || !password) {
            return NextResponse.json({ message: 'Username and password required' }, { status: 400 });
        }

        const existingUser = await prisma.user.findUnique({ where: { username } });
        if (existingUser) return NextResponse.json({ message: 'Username already taken' }, { status: 400 });

        const hashedPassword = await bcrypt.hash(password, 10);
        const newAdmin = await prisma.user.create({
            data: { username, password: hashedPassword, role: 'ADMIN' },
            select: { id: true, username: true, role: true }
        });

        return NextResponse.json(newAdmin, { status: 201 });
    } catch (error) {
        return NextResponse.json({ message: 'Error creating admin' }, { status: 500 });
    }
}
