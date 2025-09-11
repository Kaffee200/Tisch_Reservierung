import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
	try {
		const restaurants = await prisma.restaurant.findMany();
		return NextResponse.json(restaurants);
	} catch (error: any) {
		console.error('❌ Fehler beim Laden der Restaurants:', error);
		return NextResponse.json(
			{ error: error.message || 'Interner Serverfehler' },
			{ status: 500 }
		);
	}
}
