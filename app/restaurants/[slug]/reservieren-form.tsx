'use client';
import { useEffect, useState } from 'react';
import { Tischplan } from '@/components/Tischplan';
import { useRouter } from 'next/navigation';

type Props = {
	restaurantId: string;
	tables: Array<{ id: string; shape: string; seats: number }>;
};

export default function ReservierenForm({ restaurantId, tables }: Props) {
	// Alle Hooks zuerst!
	const [start, setStart] = useState('');
	const [end, setEnd] = useState('');
	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [partySize, setPartySize] = useState<number>(2);
	const [selected, setSelected] = useState<string | null>(null);
	const [loading, setLoading] = useState(false);
	const [reservierteTische, setReservierteTische] = useState<string[]>([]);
	const router = useRouter();

	//  Reservierte Tische farbig markieren
	useEffect(() => {
		const fetchReservations = async () => {
			const res = await fetch(
				`/api/reservations-clean?start=${start}&end=${end}`
			);
			const data = await res.json();
			const belegteTische = data.map((r: any) => r.tableId);
			setReservierteTische(belegteTische);
		};

		fetchReservations();
	}, [start, end]);

	const tablesMitStatus = tables.map((t) => ({
		...t,
		reserved: reservierteTische.includes(t.id),
	}));

	<Tischplan tables={tablesMitStatus} onSelect={(id) => setSelected(id)} />;

	useEffect(() => {
		const now = new Date();
		const startISO = now.toISOString().slice(0, 16);
		const endDate = new Date(now.getTime() + 2 * 60 * 60 * 1000);
		const endISO = endDate.toISOString().slice(0, 16);

		setStart(startISO);
		setEnd(endISO);
	}, []);

	// Bedingung erst nach allen Hooks
	if (!start || !end) return null;

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setLoading(true);

		if (!selected) {
			alert('Bitte wähle einen Tisch aus.');
			setLoading(false);
			return;
		}

		const requestBody = {
			tableId: selected,
			restaurantId,
			start,
			end,
			partySize,
			name,
			email,
		};

		try {
			console.log(requestBody);
			const res = await fetch('/api/reservations-clean', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(requestBody),
			});

			if (res.ok) {
				const data = await res.json();

				const query = new URLSearchParams({
					restaurant: restaurantId,
					datum: start.slice(0, 10),
					zeit: start.slice(11, 16),
					tisch: selected!,
					name,
				});

				router.push(`/reservierung/erfolg?${query.toString()}`);
			} else {
				const error = await res.json();
				const message =
					typeof error === 'object' && error !== null && 'error' in error
						? (error as { error: string }).error
						: 'Unbekannter Fehler bei der Reservierung.';
				alert(`Fehler: ${message}`);
			}
		} catch (err) {
			alert('Netzwerkfehler oder Server nicht erreichbar.');
		} finally {
			setLoading(false);
		}
	};

	return (
		<div
			className="reservierung-grid"
			style={{
				display: 'grid',
				gap: 16,
				gridTemplateColumns: '1.2fr 1fr',
				alignItems: 'start',
				marginTop: 24,
			}}
		>
			<Tischplan tables={tablesMitStatus} onSelect={(id) => setSelected(id)} />

			<form
				onSubmit={handleSubmit}
				style={{
					display: 'grid',
					gap: 12,
					background: 'var(--card)',
					padding: 16,
					borderRadius: 16,
				}}
			>
				<label htmlFor="start">
					<span>Start</span>
					<input
						id="start"
						type="datetime-local"
						value={start}
						onChange={(e) => setStart(e.target.value)}
						required
					/>
				</label>

				<label htmlFor="end">
					<span>Ende</span>
					<input
						id="end"
						type="datetime-local"
						value={end}
						onChange={(e) => setEnd(e.target.value)}
						required
					/>
				</label>

				<label htmlFor="partySize">
					<span>Personen</span>
					<input
						id="partySize"
						type="number"
						min={1}
						value={partySize}
						onChange={(e) => setPartySize(Number(e.target.value))}
					/>
				</label>

				<label htmlFor="name">
					<span>Name</span>
					<input
						id="name"
						type="text"
						value={name}
						onChange={(e) => setName(e.target.value)}
						required
					/>
				</label>

				<label htmlFor="email">
					<span>E-Mail</span>
					<input
						id="email"
						type="email"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						required
					/>
				</label>

				<button disabled={!selected || loading}>
					{loading ? 'Reserviere...' : 'Reservieren'}
				</button>
			</form>

			<style jsx>{`
				label {
					display: grid;
					gap: 6px;
					color: var(--muted);
				}
				input {
					border: 1px solid rgba(255, 255, 255, 0.08);
					padding: 10px 12px;
					border-radius: 10px;
					color: var(--text);
					z-index: 10;
					position: relative;
				}
				input:focus {
					outline: none;
					box-shadow: var(--ring);
					border-color: transparent;
				}
				@media (max-width: 900px) {
					.reservierung-grid {
						grid-template-columns: 1fr;
					}
				}
			`}</style>
		</div>
	);
}
