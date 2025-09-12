// ./auth.ts (im Projekt-Root)
import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';

export const {
	auth,
	handlers: { GET, POST },
	signIn,
	signOut,
} = NextAuth({
	providers: [
		Credentials({
			name: 'Admin Login',
			credentials: {
				username: { label: 'Benutzername', type: 'text' },
				password: { label: 'Passwort', type: 'password' },
			},
			async authorize(credentials) {
				if (!credentials) return null;
				const { username, password } = credentials;
				if (username === 'admin' && password === 'geheim123') {
					return { id: '1', name: 'Admin', email: 'admin@example.com' };
				}
				return null;
			},
		}),
	],
	session: {
		strategy: 'jwt',
	},
	pages: {
		signIn: '/login',
	},
});
