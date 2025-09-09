'use client';
import { useMemo, useState } from 'react';

type TableShape = 'RECT' | 'CIRCLE';
type Table = {
	id: string;
	name: string;
	seats: number;
	shape: TableShape;
	x: number;
	y: number;
	width?: number;
	height?: number;
	radius?: number;
	rotation?: number;
	reserved?: boolean;
};

export function Tischplan({
	tables,
	onSelect,
}: {
	tables: Table[];
	onSelect: (tableId: string) => void;
}) {
	const [active, setActive] = useState<string | null>(null);
	const viewBox = '0 0 100 100';
	const color = (t: Table) =>
		t.id === active
			? '#34d399'
			: t.reserved
			? '#f87171'
			: 'rgba(255,255,255,0.85)';

	const items = useMemo(() => tables, [tables]);

	return (
		<div style={{ background: 'var(--card)', padding: 16, borderRadius: 16 }}>
			<svg viewBox={viewBox} width="100%" style={{ aspectRatio: '1 / 1' }}>
				<defs>
					<filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
						<feDropShadow dx="0" dy="1" stdDeviation="1" floodOpacity="0.25" />
					</filter>
				</defs>

				{/* Raum / Bühne */}
				<rect
					x="0"
					y="0"
					width="100"
					height="100"
					rx="4"
					fill="transparent"
					stroke="rgba(255,255,255,0.08)"
				/>

				{items.map((t) => (
					<g
						key={t.id}
						transform={`translate(${t.x} ${t.y}) rotate(${t.rotation ?? 0})`}
						tabIndex={0}
						role="button"
						aria-label={`Tisch ${t.name}, ${t.seats} Plätze`}
						onClick={() => {
							if (!t.reserved) {
								setActive(t.id);
								onSelect(t.id);
							}
						}}
						onKeyDown={(e) => {
							if (e.key === 'Enter' && !t.reserved) {
								setActive(t.id);
								onSelect(t.id);
							}
						}}
						style={{
							cursor: t.reserved ? 'not-allowed' : 'pointer',
							outline: 'none',
						}}
					>
						{t.shape === 'RECT' ? (
							<rect
								x={-((t.width ?? 8) / 2)}
								y={-((t.height ?? 6) / 2)}
								width={t.width ?? 8}
								height={t.height ?? 6}
								rx={1.5}
								fill={color(t)}
								filter="url(#shadow)"
							/>
						) : (
							<circle
								r={t.radius ?? 3.5}
								fill={color(t)}
								filter="url(#shadow)"
							/>
						)}
						<text
							x={0}
							y={0.5}
							textAnchor="middle"
							fontSize={2.4}
							fill="#0b0c10"
							fontWeight={800}
						>
							{t.name}
						</text>
					</g>
				))}
			</svg>
			<div
				style={{
					display: 'flex',
					gap: 8,
					color: 'var(--muted)',
					marginTop: 8,
					fontSize: 14,
				}}
			>
				<span>Frei</span>
				<span
					style={{
						width: 10,
						height: 10,
						background: '#fff',
						borderRadius: 2,
						display: 'inline-block',
					}}
				/>
				<span>Belegt</span>
				<span
					style={{
						width: 10,
						height: 10,
						background: '#f87171',
						borderRadius: 2,
						display: 'inline-block',
					}}
				/>
				<span>Ausgewählt</span>
				<span
					style={{
						width: 10,
						height: 10,
						background: '#34d399',
						borderRadius: 2,
						display: 'inline-block',
					}}
				/>
			</div>
		</div>
	);
}
