// components/UserGreeting.tsx
'use client';

import { useSession } from 'next-auth/react';

export default function UserGreeting() {
	const { data: session } = useSession();

	if (!session) return null;

	return (
		<p style={{ fontWeight: 'bold' }}>
			👋 Hallo, {session.user?.name ?? 'Gast'}!
		</p>
	);
}
