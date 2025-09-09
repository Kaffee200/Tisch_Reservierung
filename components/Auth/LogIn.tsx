'use client';
import { signIn } from 'next-auth/react';

import { FaGithub } from 'react-icons/fa';

import { handleSignIn } from '@/app/actions/auth';

export default function LogIn() {
	return (
		<form action={handleSignIn}>
			<button onClick={() => signIn()}>
				Anmelden mit GitHub <FaGithub />
			</button>
		</form>
	);
}
