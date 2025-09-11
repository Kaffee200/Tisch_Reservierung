'use client';

import dynamic from 'next/dynamic';

const ReservierenForm = dynamic(() => import('./reservieren-form'), {
	ssr: false,
});

export function ReservierenFormWrapper({
	restaurantId,
	tables,
}: {
	restaurantId: string;
	tables: any[];
}) {
	return <ReservierenForm restaurantId={restaurantId} tables={tables} />;
}
