// app/api/admin/logout.ts
import { cookies } from 'next/headers';

export async function POST() {
	cookies().set('auth_token', '', { path: '/', maxAge: 0 });
	return new Response('Logged out', { status: 200 });
}
