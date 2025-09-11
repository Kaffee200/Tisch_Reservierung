import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
	try {
		const body = await request.json();
		const { tableId, start, end, partySize, name, email } = body;

		const user = await prisma.user.upsert({
			where: { email },
			update: {},
			create: {
				name,
				email,
				role: 'GUEST',
				password: null,
			},
		});

		const reservation = await prisma.reservation.create({
			data: {
				tableId,
				start: new Date(start),
				end: new Date(end),
				partySize,
				userId: user.id,
			},
		});

		return NextResponse.json({ ok: true, reservation });
	} catch (error: any) {
		console.error('Fehler bei POST /api/reservations-clean:', error);
		return NextResponse.json(
			{ error: error.message || 'Interner Serverfehler' },
			{ status: 500 }
		);
	}
}
