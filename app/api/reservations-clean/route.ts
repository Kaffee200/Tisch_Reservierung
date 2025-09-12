import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { reservationSchema } from '@/lib/validation/reservation-schema';
import { Role } from '@prisma/client';

export async function GET(request: NextRequest) {
	try {
		const { searchParams } = new URL(request.url);
		const filter = searchParams.get('filter');
		const restaurantId = searchParams.get('restaurantId');

		const where: Record<string, any> = {};

		// 📅 Zeitraumfilter
		const now = new Date();
		if (filter === 'heute') {
			where.start = { gte: new Date(now.setHours(0, 0, 0, 0)) };
			where.end = { lte: new Date(now.setHours(23, 59, 59, 999)) };
		} else if (filter === 'woche') {
			const start = new Date(now);
			start.setDate(now.getDate() - now.getDay());
			const end = new Date(start);
			end.setDate(start.getDate() + 6);
			where.start = { gte: start };
			where.end = { lte: end };
		} else if (filter === 'monat') {
			const start = new Date(now.getFullYear(), now.getMonth(), 1);
			const end = new Date(
				now.getFullYear(),
				now.getMonth() + 1,
				0,
				23,
				59,
				59,
				999
			);
			where.start = { gte: start };
			where.end = { lte: end };
		}

		// 🏢 Restaurantfilter
		if (restaurantId) {
			where.restaurantId = restaurantId;
		}

		const reservations = await prisma.reservation.findMany({
			where,
			include: {
				table: true,
				user: true,
				restaurant: true,
			},
		});

		return NextResponse.json(reservations);
	} catch (error) {
		console.error('❌ Fehler beim Laden:', error);
		return NextResponse.json(
			{ error: 'Interner Serverfehler' },
			{ status: 500 }
		);
	}
}

export async function POST(request: NextRequest) {
	try {
		const body = await request.json();
		const parsed = reservationSchema.parse(body);

		const user = await prisma.user.upsert({
			where: { email: parsed.email },
			update: {},
			create: {
				name: parsed.name,
				email: parsed.email,
				role: Role.GUEST,
			},
		});

		const reservation = await prisma.reservation.create({
			data: {
				tableId: parsed.tableId,
				restaurantId: parsed.restaurantId,
				start: new Date(parsed.start),
				end: new Date(parsed.end),
				partySize: parsed.partySize,
				userId: user.id,
			},
		});

		return NextResponse.json({ ok: true, reservation });
	} catch (error) {
		console.error('❌ Fehler beim Erstellen der Reservierung:', error);
		return NextResponse.json(
			{ error: 'Interner Serverfehler' },
			{ status: 500 }
		);
	}
}
