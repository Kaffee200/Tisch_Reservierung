import { prisma } from '@/lib/prisma';
import Link from 'next/link';

export default async function RestaurantsPage() {
	const restaurants = await prisma.restaurant.findMany();

	return (
		<main className="default-layout">
			<h1>Online Tisch Reservierung</h1>
			<ul>
				{restaurants.map((r) => (
					<li key={r.id}>
						<Link href={`/restaurants/${r.slug}`}>{r.name}</Link>
					</li>
				))}
			</ul>
		</main>
	);
}
