import { SignJWT } from 'jose';
import { cookies } from 'next/headers';
import { prisma } from '@/lib/prisma';
import bcrypt from 'bcrypt';

export async function POST(req: Request) {
	try {
		const { email, password } = await req.json();

		// 1. Benutzer aus DB holen
		const user = await prisma.user.findUnique({ where: { email } });
		if (!user || user.role !== 'ADMIN') {
			return new Response('Kein Admin-Zugang', { status: 401 });
		}

		// 2. Passwort prüfen
		const valid = await bcrypt.compare(password, user.password);
		if (!valid) {
			return new Response('Falsches Passwort', { status: 401 });
		}

		// 3. JWT erstellen
		const token = await new SignJWT({ userId: user.id, role: user.role })
			.setProtectedHeader({ alg: 'HS256' })
			.setExpirationTime('2h')
			.sign(new TextEncoder().encode(process.env.JWT_SECRET));

		// 4. Cookie setzen
		cookies().set('auth_token', token, {
			httpOnly: true,
			secure: true,
			path: '/',
		});

		return new Response('Login erfolgreich', { status: 200 });
	} catch (error) {
		console.error('Login-Fehler:', error);
		return new Response('Interner Fehler beim Login', { status: 500 });
	}
}
