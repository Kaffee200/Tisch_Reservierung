import { useSession } from 'next-auth/react';
import User from './User';

export default function Profile() {
	const { data: session } = useSession();

	if (!session?.user) return null;

	return <User name={session.user.name} image={session.user.image} />;
}
