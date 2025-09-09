// app/restaurants/[slug]/page.tsx
import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { ReservierenForm } from './reservieren-form';

export default async function Page({ params }: { params: { slug: string } }) {
	const restaurant = await prisma.restaurant.findUnique({
		where: { slug: params.slug },
		include: { tables: true },
	});
	if (!restaurant) return notFound();

	return (
		<div className="container" style={{ padding: '2rem 0' }}>
			<h1>{restaurant.name}</h1>
			<p style={{ color: 'var(--muted)' }}>{restaurant.description}</p>
			<ReservierenForm
				restaurantId={restaurant.id}
				tables={restaurant.tables}
			/>
		</div>
	);
}
