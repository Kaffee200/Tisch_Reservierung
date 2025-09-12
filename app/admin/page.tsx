// app/admin/page.tsx
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/authOptions';
import AdminDashboard from '@/components/AdminDashboard';

export default async function AdminPage() {
	const session = await getServerSession(authOptions);

	if (!session) {
		return (
			<div style={{ padding: '2rem' }}>
				<h1>⛔ Kein Zugriff</h1>
				<p>
					Bitte <a href="/login">einloggen</a>, um das Dashboard zu sehen.
				</p>
			</div>
		);
	}

	return <AdminDashboard session={session} />;
}
