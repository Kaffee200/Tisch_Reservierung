import { auth } from '@/components/Auth/auth';
import FooterClient from './FooterClient';

export default async function Footer() {
	const session = await auth();

	return (
		<footer className="site-footer">
			<small>
				&copy; {new Date().getFullYear()} TableTime — Reserviere smart.
			</small>
			<FooterClient session={session} />
		</footer>
	);
}
