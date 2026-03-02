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
        const committees = await prisma.committee.findMany({
            include: { members: true },
            orderBy: { cohortYear: 'desc' }
        });
        return NextResponse.json(committees);
    } catch (error) {
        return NextResponse.json({ message: 'Error fetching committees' }, { status: 500 });
    }
}

export async function POST(request) {
    const admin = await verifyAdmin(request);
    if (!admin) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

    try {
        const { cohortYear, description, previous, current } = await request.json();

        if (!cohortYear) {
            return NextResponse.json({ message: 'Cohort Year is required' }, { status: 400 });
        }

        const newCommittee = await prisma.committee.create({
            data: { cohortYear, description, previous, current }
        });

        return NextResponse.json(newCommittee, { status: 201 });
    } catch (error) {
        return NextResponse.json({ message: 'Error creating committee' }, { status: 500 });
    }
}
