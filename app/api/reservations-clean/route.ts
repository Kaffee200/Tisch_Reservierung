import { NextResponse, NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import type { Prisma } from '@prisma/client';
import { reservationSchema } from '@/lib/validation/reservation-schema';
import { Role } from '@prisma/client';

export async function GET(request: NextRequest) {
	try {
		const { searchParams } = new URL(request.url);
		const filter = searchParams.get('filter');
		const restaurantId = searchParams.get('restaurantId');

		// Dynamisches Filterobjekt
		const where: any = {};

		// Zeitraumfilter
		if (filter === 'heute') {
			const now = new Date();
			const startOfDay = new Date(
				now.getFullYear(),
				now.getMonth(),
				now.getDate()
			);
			const endOfDay = new Date(
				now.getFullYear(),
				now.getMonth(),
				now.getDate() + 1
			);
			where.start = { gte: startOfDay };
			where.end = { lte: endOfDay };
		} else if (filter === 'woche') {
			const now = new Date();
			const startOfWeek = new Date(
				now.getFullYear(),
				now.getMonth(),
				now.getDate() - now.getDay()
			);
			const endOfWeek = new Date(
				now.getFullYear(),
				now.getMonth(),
				now.getDate() + (6 - now.getDay())
			);
			where.start = { gte: startOfWeek };
			where.end = { lte: endOfWeek };
		} else if (filter === 'monat') {
			const now = new Date();
			const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
			const endOfMonth = new Date(
				now.getFullYear(),
				now.getMonth() + 1,
				0,
				23,
				59,
				59,
				999
			);
			where.start = { gte: startOfMonth };
			where.end = { lte: endOfMonth };
		}

		// Restaurantfilter
		if (restaurantId) {
			where.restaurantId = restaurantId;
		}
		import { prisma } from '@/lib/prisma';

		const findMany = prisma.reservation
			.findMany as Prisma.ReservationDelegate['findMany'];

		const reservations = await findMany({
			where,
			include: {
				table: true,
				user: true,
				restaurant: true,
			},
		});

		return NextResponse.json(reservations);
	} catch (error: any) {
		console.error('❌ Fehler beim Laden:', error);
		return NextResponse.json(
			{ error: error.message || 'Interner Serverfehler' },
			{ status: 500 }
		);
	}
}

export async function POST(request: NextRequest) {
	try {
		const body = await request.json();
		console.log('📦 Request Body:', body);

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

		console.log('📦 Reservierung wird erstellt mit:', {
			tableId: parsed.tableId,
			restaurantId: parsed.restaurantId,
			start: parsed.start,
			end: parsed.end,
			partySize: parsed.partySize,
			userId: user.id,
		});

		const reservation = await prisma.reservation.create({
			data: {
				tableId: parsed.tableId,
				restaurantId: parsed.restaurantId,
				start: new Date(parsed.start),
				end: new Date(parsed.end),
				partySize: parsed.partySize,
				userId: user.id, // ✅ Jetzt existiert `user`
			},
		});
		console.log('👤 Benutzer angelegt oder gefunden:', user);
		console.log('📅 Reservierung erfolgreich erstellt:', reservation);

		return NextResponse.json({ ok: true, reservation });
	} catch (error: any) {
		console.error('❌ Interner Fehler:', error);
		return NextResponse.json(
			{ error: error.message || 'Interner Serverfehler' },
			{ status: 500 }
		);
	}
}
