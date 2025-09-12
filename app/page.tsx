import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import styles from './page.module.css';

export default async function RestaurantsPage() {
	try {
		type Restaurant = {
			id: string;
			name: string;
			slug: string;
			image: string;
		};
		const restaurants: Restaurant[] = await prisma.restaurant.findMany();

		return (
			<main className="default-layout">
				<h1>Online Tisch Reservierung</h1>
				<div className={styles.restaurantGrid}>
					{restaurants.map((r: Restaurant) => (
						<Link
							key={r.id}
							href={`/restaurants/${r.slug}`}
							className={styles.restaurantCard}
						>
							<img
								src={
									r.image
										? `/${r.image.replace(/^\/?/, '')}`
										: '/img/default.jpg'
								}
								alt={r.name}
							/>

							<h2>{r.name}</h2>
							<p>Jetzt reservieren</p>
						</Link>
					))}
				</div>
			</main>
		);
	} catch (error) {
		console.error('Fehler beim Laden der Restaurants:', error);
		return (
			<main className="default-layout">
				<h1>Fehler beim Laden der Restaurants</h1>
				<p>{String(error)}</p>
			</main>
		);
	}
}
