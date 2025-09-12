// app/login/page.tsx
'use client';

import { signIn } from 'next-auth/react'; // ← das ist korrekt für Client Components
import { useState } from 'react';

export default function LoginPage() {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [error, setError] = useState('');

	const handleLogin = async () => {
		const res = await fetch('/api/login', {
			method: 'POST',
			body: JSON.stringify({ email, password }),
			headers: { 'Content-Type': 'application/json' },
		});

		const data = await res.json();

		if (data.error) {
			setError('Login fehlgeschlagen. Bitte prüfen Sie Ihre Eingaben.');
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
