// app/admin/page.tsx
import { auth } from '@/auth';
import AdminDashboard from '@/components/AdminDashboard';

export default async function AdminPage() {
	const session = await auth();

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

	return <AdminDashboard />;
}
