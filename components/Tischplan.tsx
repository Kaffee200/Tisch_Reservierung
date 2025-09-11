'use client';
import { useMemo, useState } from 'react';
import styles from './Tischplan.module.css';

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
	isSpecial?: boolean;
};

function groupTables(tables: Table[], perRow = 10): Table[][] {
	const rows: Table[][] = [];
	for (let i = 0; i < tables.length; i += perRow) {
		rows.push(tables.slice(i, i + perRow));
	}
	return rows;
}

export function Tischplan({
	tables,
	onSelect,
}: {
	tables: Table[];
	onSelect: (tableId: string) => void;
}) {
	const [active, setActive] = useState<string | null>(null);
	const grouped = useMemo(() => groupTables(tables, 5), [tables]);

	return (
		<div className={styles.wrapper}>
			<h2 className={styles.heading}>Tischübersicht</h2>
			<div className={styles.scrollArea}>
				<div className={styles.grid}>
					{grouped.map((row, rowIndex) => (
						<div key={rowIndex} className={styles.row}>
							{row.map((t) => (
								<div
									key={t.id}
									className={`${styles.table} ${
										t.reserved ? styles.reserved : ''
									} ${t.isSpecial ? styles.special : ''} ${
										t.id === active ? styles.active : ''
									}`}
									onClick={() => {
										if (!t.reserved) {
											setActive(t.id);
											onSelect(t.id);
										}
									}}
								>
									<strong>{t.name}</strong>
									<p>{t.seats} Plätze</p>
								</div>
							))}
						</div>
					))}
				</div>
			</div>

			<div className={styles.legend}>
				<span>Frei</span>
				<span className={styles.colorFree} />
				<span>Belegt</span>
				<span className={styles.colorReserved} />
				<span>Ausgewählt</span>
				<span className={styles.colorActive} />
				<span>Sonderbereich</span>
				<span className={styles.colorSpecial} />
			</div>
		</div>
	);
}
