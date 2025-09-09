import pkg from '@prisma/client';
const { PrismaClient, TableShape } = pkg;

const prisma = new PrismaClient();

async function main() {
	console.log('🌱 Seeding Restaurants und Tische...');

	const restaurants = [
		{
			name: 'Lessing',
			slug: 'lessing',
			address: 'Lessingstraße 12, Halle',
			description: 'Moderne Küche mit regionalen Zutaten',
			tables: [
				{
					name: 'T1',
					seats: 4,
					shape: 'RECT',
					x: 20,
					y: 20,
					width: 10,
					height: 6,
				},
				{ name: 'T2', seats: 2, shape: 'CIRCLE', x: 40, y: 20, radius: 3.5 },
				{
					name: 'T3',
					seats: 6,
					shape: 'RECT',
					x: 60,
					y: 20,
					width: 12,
					height: 6,
				},
				{ name: 'T4', seats: 4, shape: 'CIRCLE', x: 80, y: 20, radius: 4 },
			],
		},
		{
			name: 'Alik’s Bistro',
			slug: 'aliks-bistro',
			address: 'Marktplatz 1, Halle',
			description: 'Gemütliches Bistro mit französischem Flair',
			tables: [
				{ name: 'A1', seats: 2, shape: 'CIRCLE', x: 20, y: 40, radius: 3 },
				{
					name: 'A2',
					seats: 4,
					shape: 'RECT',
					x: 40,
					y: 40,
					width: 10,
					height: 6,
				},
				{
					name: 'A3',
					seats: 6,
					shape: 'RECT',
					x: 60,
					y: 40,
					width: 12,
					height: 6,
				},
				{ name: 'A4', seats: 2, shape: 'CIRCLE', x: 80, y: 40, radius: 3 },
			],
		},
	];

	for (const r of restaurants) {
		const restaurant = await prisma.restaurant.create({
			data: {
				name: r.name,
				slug: r.slug,
				address: r.address,
				description: r.description,
				tables: {
					create: r.tables.map((t) => ({
						name: t.name,
						seats: t.seats,
						shape: TableShape[t.shape as keyof typeof TableShape],
						x: t.x,
						y: t.y,
						width: t.width ?? null,
						height: t.height ?? null,
						radius: t.radius ?? null,
					})),
				},
			},
		});
		console.log(`✅ Restaurant "${restaurant.name}" angelegt`);
	}

	console.log('🌿 Seeding abgeschlossen');
}

main()
	.catch((e) => {
		console.error('❌ Fehler beim Seeding:', e);
		process.exit(1);
	})
	.finally(() => prisma.$disconnect());
