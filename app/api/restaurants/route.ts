import { prisma } from '@/lib/prisma';
import type { Prisma } from '@prisma/client';
import { NextResponse } from 'next/server';

export async function GET() {
	try {
		const findMany = prisma.restaurant
			.findMany as Prisma.RestaurantDelegate['findMany'];

		const restaurants = await findMany();

		return NextResponse.json(restaurants);
	} catch (error: any) {
		console.error('❌ Fehler beim Laden der Restaurants:', error);
		return NextResponse.json(
			{ error: 'Fehler beim Laden der Restaurants' },
			{ status: 500 }
		);
	}
}
