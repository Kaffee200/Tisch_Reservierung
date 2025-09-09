'use client';
import { useState } from 'react';
import { Tischplan } from '@/components/Tischplan';
import { handleSignIn } from '@/app/actions/auth';

export function ReservierenForm({
	restaurantId,
	tables,
}: {
	restaurantId: string;
	tables: any[];
}) {
	const [start, setStart] = useState<string>('');
	const [end, setEnd] = useState<string>('');
	const [partySize, setPartySize] = useState<number>(2);
	const [selected, setSelected] = useState<string | null>(null);
	const [loading, setLoading] = useState(false);

	return (
		<div
			style={{
				display: 'grid',
				gap: 16,
				gridTemplateColumns: '1.2fr 1fr',
				alignItems: 'start',
				marginTop: 24,
			}}
		>
			<Tischplan
				tables={tables.map((t) => ({ ...t, reserved: false }))}
				onSelect={(id) => setSelected(id)}
			/>
			<form
				action={handleSignIn}
				onSubmit={async (e) => {
					e.preventDefault();
					setLoading(true);
					const res = await fetch('/api/reservations', {
						method: 'POST',
						headers: { 'Content-Type': 'application/json' },
						body: JSON.stringify({
							restaurantId,
							tableId: selected,
							start,
							end,
							partySize,
						}),
					});
					setLoading(false);
					if (res.ok) alert('Reservierung bestätigt!');
					else alert('Konnte nicht reservieren.');
				}}
				style={{
					display: 'grid',
					gap: 12,
					background: 'var(--card)',
					padding: 16,
					borderRadius: 16,
				}}
			>
				<label>
					<span>Start</span>
					<input
						type="datetime-local"
						value={start}
						onChange={(e) => setStart(e.target.value)}
						required
					/>
				</label>
				<label>
					<span>Ende</span>
					<input
						type="datetime-local"
						value={end}
						onChange={(e) => setEnd(e.target.value)}
						required
					/>
				</label>
				<label>
					<span>Personen</span>
					<input
						type="number"
						min={1}
						value={partySize}
						onChange={(e) => setPartySize(Number(e.target.value))}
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
					background: #0f1015;
					border: 1px solid rgba(255, 255, 255, 0.08);
					padding: 10px 12px;
					border-radius: 10px;
					color: var(--text);
				}
				input:focus {
					outline: none;
					box-shadow: var(--ring);
					border-color: transparent;
				}
				@media (max-width: 900px) {
					div {
						grid-template-columns: 1fr;
					}
				}
			`}</style>
		</div>
	);
}
