import FooterClient from './FooterClient';

export default async function Footer() {
	return (
		<footer className="site-footer">
			<small>
				&copy; {new Date().getFullYear()} TableTime — Reserviere smart.
			</small>
		</footer>
	);
}
