import CredentialsProvider from 'next-auth/providers/credentials';
import type { NextAuthOptions } from 'next-auth';

export const authOptions: NextAuthOptions = {
	providers: [
		CredentialsProvider({
			name: 'Admin Login',
			credentials: {
				username: { label: 'Benutzername', type: 'text' },
				password: { label: 'Passwort', type: 'password' },
			},
			async authorize(credentials) {
				console.log('Login-Versuch mit:', credentials);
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
};
