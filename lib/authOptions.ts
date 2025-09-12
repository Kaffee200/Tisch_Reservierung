import type { AuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import bcrypt from 'bcrypt';
import { prisma } from '@/lib/prisma';

export const authOptions: AuthOptions = {
	debug: true,

	providers: [
		CredentialsProvider({
			name: 'Credentials',
			credentials: {
				username: { label: 'Benutzername', type: 'text' },
				password: { label: 'Passwort', type: 'password' },
			},
			async authorize(credentials) {
				try {
					if (!credentials?.username || !credentials?.password) return null;

					const user = await prisma.user.findFirst({
						where: { name: credentials.username },
					});

					if (
						user &&
						(await bcrypt.compare(credentials.password, user.password))
					) {
						return {
							id: user.id,
							name: user.name,
							email: user.email,
						};
					}

					return null;
				} catch (error) {
					console.error('Authorize error:', error);
					return null;
				}
			},
		}),
	],
	session: { strategy: 'jwt' },
	pages: {
		signIn: '/login',
		error: '/login',
	},
	callbacks: {
		async jwt({ token, user }) {
			if (user) {
				token.id = user.id;
				token.name = user.name;
				token.email = user.email;
			}
			return token;
		},
		async session({ session, token }) {
			if (token) {
				session.user = {
					id: token.id,
					name: token.name,
					email: token.email,
				};
			}
			return session;
		},
	},
};
