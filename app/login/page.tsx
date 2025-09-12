'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
	const [username, setUsername] = useState('');
	const [password, setPassword] = useState('');
	const [error, setError] = useState('');
	const router = useRouter();

	const handleLogin = async (e: React.FormEvent) => {
		e.preventDefault();

		const result = await signIn('credentials', {
			redirect: false,
			username,
			password,
		});

		if (result?.error) {
			setError('Login fehlgeschlagen');
		} else {
			router.push('/admin'); // eleganter als window.location.href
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
