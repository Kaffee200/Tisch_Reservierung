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
			image: '/img/lessing.jpg',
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
			name: 'Anny Kilkeny',
			slug: 'anny-kilkeny',
			address: 'August-Bebel-Straße 52, Halle',
			description: 'Irish Pub & Biergarten',
			image: '/img/anny.jpg',
			tables: [
				{
					name: 'A1',
					seats: 4,
					shape: 'RECT',
					x: 20,
					y: 20,
					width: 10,
					height: 6,
				},
				{ name: 'A2', seats: 2, shape: 'CIRCLE', x: 40, y: 20, radius: 3.5 },
				{
					name: 'A3',
					seats: 6,
					shape: 'RECT',
					x: 60,
					y: 20,
					width: 12,
					height: 6,
				},
				{ name: 'A4', seats: 4, shape: 'CIRCLE', x: 80, y: 20, radius: 4 },
			],
		},
		{
			name: 'Alik’s Bistro',
			slug: 'aliks-bistro',
			address: 'Marktplatz 1, Halle',
			description: 'Gemütliches Bistro mit französischem Flair',
			image: '/img/aliks.jpg',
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
		{
			name: 'Spätschicht',
			slug: 'spaetschicht',
			address: 'Torstraße 20, Halle',
			description: 'Kneipe mit rustikalen Gerichten',
			image: '/img/spätschicht.jpg',
			tables: [
				{ name: 'S1', seats: 2, shape: 'CIRCLE', x: 20, y: 40, radius: 3 },
				{
					name: 'S2',
					seats: 4,
					shape: 'RECT',
					x: 40,
					y: 40,
					width: 10,
					height: 6,
				},
				{
					name: 'S3',
					seats: 6,
					shape: 'RECT',
					x: 60,
					y: 40,
					width: 12,
					height: 6,
				},
				{ name: 'S4', seats: 2, shape: 'CIRCLE', x: 80, y: 40, radius: 3 },
			],
		},
		{
			name: 'Petrushka',
			slug: 'petrushka',
			address: 'Scharrenstraße 9, Halle',
			description: 'Cafe | Bar | Bistro',
			image: '/img/pitruschka.svg',
			tables: [
				{ name: 'P1', seats: 2, shape: 'CIRCLE', x: 20, y: 40, radius: 3 },
				{
					name: 'P2',
					seats: 4,
					shape: 'RECT',
					x: 40,
					y: 40,
					width: 10,
					height: 6,
				},
				{
					name: 'P3',
					seats: 6,
					shape: 'RECT',
					x: 60,
					y: 40,
					width: 12,
					height: 6,
				},
				{ name: 'P4', seats: 2, shape: 'CIRCLE', x: 80, y: 40, radius: 3 },
			],
		},
		{
			name: 'Fritzengarten',
			slug: 'fritzengarten',
			address: 'Jägerplatz 14, Halle',
			description: 'Gemütlicher Biergarten mit Festzelt und 20 Tischen',
			image: '/img/fritzengarten.jpg',
			tables: [
				// 20 reguläre Tische
				...Array.from({ length: 20 }, (_, i) => ({
					name: `F${i + 1}`,
					seats: 4,
					shape: 'RECT',
					x: 10 + i * 5,
					y: 60,
					width: 10,
					height: 6,
				})),
				// Festzelt mit 80 Sitzplätzen
				{
					name: 'Festzelt',
					seats: 80,
					shape: 'RECT',
					x: 10,
					y: 80,
					width: 50,
					height: 20,
					isSpecial: true, // 👈 Sonderkennzeichnung
				},
			],
		},
	];

	for (const r of restaurants) {
		const restaurant = await prisma.restaurant.upsert({
			where: { slug: r.slug },
			update: {}, // keine Änderungen, wenn vorhanden
			create: {
				name: r.name,
				slug: r.slug,
				address: r.address,
				description: r.description,
				image: r.image,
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
		console.log(`✅ Restaurant "${restaurant.name}" verarbeitet`);
	}

	console.log('🌿 Seeding abgeschlossen');
}

main()
	.catch((e) => {
		console.error('❌ Fehler beim Seeding:', e);
		process.exit(1);
	})
	.finally(() => prisma.$disconnect());
