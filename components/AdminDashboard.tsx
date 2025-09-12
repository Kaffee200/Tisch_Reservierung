'use client';

import { useEffect, useState } from 'react';
import styles from './AdminDashboard.module.css';
import UserGreeting from './UserGreeting';
import LogoutButton from './LogoutButton';

export default function AdminDashboard() {
	const [reservierungen, setReservierungen] = useState([]);
	const [restaurants, setRestaurants] = useState([]);
	const [restaurantId, setRestaurantId] = useState('');
	const [zeitraum, setZeitraum] = useState('alle');

	type Restaurant = {
		id: string;
		name: string;
		// weitere Felder
	};

	type ApiResponse = {
		restaurants: Restaurant[];
	};

	// Restaurants laden
	useEffect(() => {
		fetch('/api/restaurants')
			.then((res) => res.json())
			.then((data) => {
				console.log('📦 Geladene Restaurants:', data);
				// Sicherstellen, dass es ein Array ist
				const safeArray = Array.isArray(data) ? data : data.restaurants ?? [];
				setRestaurants(safeArray);
			})
			.catch((err) =>
				console.error('❌ Fehler beim Laden der Restaurants:', err)
			);
	}, []);

	// Reservierungen laden mit Filter
	useEffect(() => {
		let url = '/api/reservations-clean';
		const params = new URLSearchParams();

		if (restaurantId) params.append('restaurantId', restaurantId);
		if (zeitraum !== 'alle') params.append('filter', zeitraum);

		if (params.toString()) url += `?${params.toString()}`;

		fetch(url)
			.then((res) => res.json())
			.then((data) => setReservierungen(data))
			.catch((err) =>
				console.error('Fehler beim Laden der Reservierungen:', err)
			);
	}, [restaurantId, zeitraum]);

	return (
		<div style={{ padding: '2rem' }}>
			<UserGreeting />
			<h1>🛠️ Admin-Dashboard</h1>

			<div style={{ marginBottom: '1rem' }}>
				<label>
					Restaurant:&nbsp;&nbsp;
					<select
						value={restaurantId}
						onChange={(e) => setRestaurantId(e.target.value)}
					>
						<option value="">Alle Restaurants</option>
						{restaurants.map((r) => (
							<option key={r.id} value={r.id}>
								{r.name}
							</option>
						))}
					</select>
				</label>

				<label style={{ marginLeft: '1rem' }}>
					Zeitraum:&nbsp;&nbsp;
					<select
						value={zeitraum}
						onChange={(e) => setZeitraum(e.target.value)}
					>
						<option value="alle">Alle</option>
						<option value="heute">Heute</option>
						<option value="woche">Diese Woche</option>
						<option value="monat">Diesen Monat</option>
					</select>
				</label>
			</div>

			<table style={{ width: '100%', borderCollapse: 'collapse' }}>
				<thead>
					<tr style={{ background: '#222', color: '#fff' }}>
						<th style={{ padding: '8px' }}>Datum</th>
						<th style={{ padding: '8px' }}>Start</th>
						<th style={{ padding: '8px' }}>Ende</th>
						<th style={{ padding: '8px' }}>Restaurant</th>
						<th style={{ padding: '8px' }}>Tisch</th>
						<th style={{ padding: '8px' }}>Personen</th>
						<th style={{ padding: '8px' }}>Name</th>
						<th style={{ padding: '8px' }}>E-Mail</th>
					</tr>
				</thead>
				<tbody>
					{reservierungen.map((r) => (
						<tr key={r.id} style={{ borderBottom: '1px solid #333' }}>
							<td style={{ padding: '8px' }}>
								{new Date(r.start).toLocaleDateString('de-DE', {
									day: '2-digit',
									month: '2-digit',
									year: '2-digit',
								})}
							</td>
							<td style={{ padding: '8px' }}>
								{new Date(r.start).toLocaleTimeString('de-DE', {
									hour: '2-digit',
									minute: '2-digit',
								})}
							</td>
							<td style={{ padding: '8px' }}>
								{new Date(r.end).toLocaleTimeString('de-DE', {
									hour: '2-digit',
									minute: '2-digit',
								})}
							</td>
							<td style={{ padding: '8px' }}>{r.restaurant?.name ?? '–'}</td>
							<td style={{ padding: '8px' }}>{r.table?.name ?? '–'}</td>
							<td style={{ padding: '8px' }}>{r.partySize}</td>
							<td style={{ padding: '8px' }}>{r.user?.name ?? '–'}</td>
							<td style={{ padding: '8px' }}>{r.user?.email ?? '–'}</td>
						</tr>
					))}
				</tbody>
			</table>
			<LogoutButton />
		</div>
	);
}
