// ./auth.ts
import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';

export const { auth, handlers, signIn, signOut } = NextAuth({
	providers: [
		Credentials({
			credentials: {
				username: { label: 'Benutzername', type: 'text' },
				password: { label: 'Passwort', type: 'password' },
			},
			async authorize(credentials) {
				if (
					credentials?.username === 'admin' &&
					credentials?.password === 'geheim123'
				) {
					return { id: '1', name: 'Admin', email: 'admin@example.com' };
				}
				return null;
			},
		}),
	],
	session: { strategy: 'jwt' },
	pages: { signIn: '/login' },
});
