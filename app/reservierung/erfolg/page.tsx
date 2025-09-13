'use client';
import { useSearchParams } from 'next/navigation';

export default function ReservierungErfolg() {
	const params = useSearchParams();

	const restaurant = params!.get('restaurant');
	const name = params!.get('name');
	const datum = params!.get('datum');
	const zeit = params!.get('zeit');
	const tisch = params!.get('tisch');

	return (
		<div className="p-6">
			<h1 className="text-2xl font-bold">🎉 Reservierung erfolgreich!</h1>
			<p>Vielen Dank, {name}!</p>
			<p>Restaurant-ID: {restaurant}</p>
			<p>Datum: {datum}</p>
			<p>Uhrzeit: {zeit}</p>
			<p>Tisch: {tisch}</p>
		</div>
	);
}
