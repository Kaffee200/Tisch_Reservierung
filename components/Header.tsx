'use client';
// import { TbAtom } from 'react-icons/tb';
import MainNavigation from './MainNavigation';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

type Props = {
	isLoggedIn: boolean;
};
export default function Header({ isLoggedIn }: Props) {
	// Gibt den aktuellen Pfad ab der Domain zurück, z.B. "/" für die Startseite
	const pathname = usePathname();

	const isHomePage = pathname === '/';

	return (
		<header className="site-header">
			{isHomePage ? (
				<div className="site-header__title">
					<LogoContent />
				</div>
			) : (
				<Link className="site-header__title" href="/">
					<LogoContent />
				</Link>
			)}

			<MainNavigation isLoggedIn={isLoggedIn} />
		</header>
	);
}

function LogoContent() {
	return (
		<>
			{/* <TbAtom />*/} <img className="logo" src="/tisch.webp" alt="Logo" />
			{'   '}
			&nbsp;&nbsp;Tisch Reservierung
		</>
	);
}
