import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';

export async function POST(req: Request) {
	const session = await auth();
	const body = await req.json();
	const { tableId, start, end, partySize } = body;

	if (!tableId || !start || !end || !partySize) {
		return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
	}

	const table = await prisma.table.findUnique({ where: { id: tableId } });
	if (!table)
		return NextResponse.json({ error: 'Table not found' }, { status: 404 });
	if (partySize > table.seats)
		return NextResponse.json({ error: 'Zu viele Personen' }, { status: 400 });

	const s = new Date(start);
	const e = new Date(end);
	if (!(s < e))
		return NextResponse.json({ error: 'Ungültiger Zeitraum' }, { status: 400 });

	const overlap = await prisma.reservation.findFirst({
		where: {
			tableId,
			AND: [{ start: { lt: e } }, { end: { gt: s } }],
		},
	});
	if (overlap)
		return NextResponse.json({ error: 'Zeitfenster belegt' }, { status: 409 });

	const reservation = await prisma.reservation.create({
		data: {
			tableId,
			start: s,
			end: e,
			partySize,
			userId: session?.user?.id ?? null,
		},
	});

	return NextResponse.json({ ok: true, reservation });
}
