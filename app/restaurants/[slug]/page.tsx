import { ReservierenFormWrapper } from './ReservierenFormWrapper';
import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';

export default async function Page({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = await params; // ← das ist jetzt korrekt
	const restaurant = await prisma.restaurant.findUnique({
		where: { slug },
		include: { tables: true },
	});

	if (!restaurant) return notFound();

	return (
		<div className="container" style={{ padding: '2rem 0' }}>
			<h1>{restaurant.name}</h1>
			<p style={{ color: 'var(--muted)' }}>{restaurant.description}</p>
			<ReservierenFormWrapper
				restaurantId={restaurant.id}
				tables={restaurant.tables}
			/>
		</div>
	);
}
