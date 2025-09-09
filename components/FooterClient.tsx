'use client';

import LogIn from './Auth/LogIn';
import LogOut from './Auth/LogOut';
import User from './Auth/User';

export default function FooterClient({ session }: { session: any }) {
	return (
		<>
			{session ? <LogOut /> : <LogIn />}
			{session && <User {...session.user} />}
		</>
	);
}
