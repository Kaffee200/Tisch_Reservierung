'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
	const [password, setPassword] = useState('');
	const [error, setError] = useState('');
	const router = useRouter();

	const [username, setUsername] = useState('');

	const handleLogin = async (e: React.FormEvent) => {
		e.preventDefault();

		const res = await signIn('credentials', {
			redirect: false,
			username,
			password,
		});

		if (res?.error) {
			setError('Login fehlgeschlagen. Bitte prüfen Sie Ihre Eingaben.');
		} else {
			router.push('/admin'); // oder dein Dashboard-Pfad
		}
	};

	return (
		<div style={{ padding: '2rem' }}>
			<h1>🔐 Admin Login</h1>
			<form onSubmit={handleLogin}>
				<div>
					<label>Benutzername:</label>
					<input
						type="text"
						value={username}
						onChange={(e) => setUsername(e.target.value)}
						required
					/>
				</div>
				<div>
					<label>Passwort:</label>
					<input
						type="password"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						required
					/>
				</div>
				<button type="submit">Einloggen</button>
			</form>
			{error && <p style={{ color: 'red' }}>{error}</p>}
		</div>
	);
}
