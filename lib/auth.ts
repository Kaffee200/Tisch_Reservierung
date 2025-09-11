import { jwtVerify } from 'jose';
import { cookies } from 'next/headers';

export async function getSession() {
	const token = cookies().get('auth_token')?.value;
	if (!token) return null;

	try {
		const { payload } = await jwtVerify(
			token,
			new TextEncoder().encode(process.env.JWT_SECRET)
		);
		return payload;
	} catch {
		return null;
	}
}
