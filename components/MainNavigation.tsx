'use client';
import { useToggle } from '@/hooks/useToggle';
import { AnimatePresence, motion, stagger } from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { CgCloseO, CgMenuRound } from 'react-icons/cg';

// Verwandelt eine React-Komponente in eine animierbare Motion-Komponente
const MotionLink = motion.create(Link);

/* 
Barrierefreies Menü:
https://inclusive-components.design/menus-menu-buttons/
*/
type LinkTarget = {
	text: string;
	url: `/${string}`; // String, der mit / beginnt
	isPrivate?: boolean;
};

const linkTargets = [
	{ text: 'Startseite', url: '/' },
	{ text: 'Admin-Dashboard', url: '/admin' }, // 👈 NEU
] satisfies LinkTarget[];

type Props = {
	isLoggedIn: boolean;
	isAdmin?: boolean;
};

<MainNavigation isLoggedIn={true} isAdmin={true} />;

export default function MainNavigation({ isLoggedIn, isAdmin }: Props) {
	const [isOpen, toggleMenu, , , closeMenu] = useToggle(false);
	/* Wenn pathname sich ändert, soll das Menü geschlossen werden. */
	const pathname = usePathname();
	useEffect(closeMenu, [pathname, closeMenu]);

	const listVariants = {
		closed: { opacity: 0, scaleY: 0 },
		open: { opacity: 1, scaleY: 1 },
	};

	return (
		<nav className="main-navigation">
			{/* Toggle-Funktion mit Button verbinden und nach dem Menü-Text ein wechselndes
      Icon darstellen, das offen bzw. geschlossen signalisiert:
      https://react-icons.github.io/react-icons/  */}
			<motion.button
				onClick={toggleMenu}
				className="main-navigation__button"
				aria-expanded={isOpen}
				aria-label="Hauptmenü"
				whileHover={{ scale: 1.1 }}
				whileFocus={{ scale: 1.1 }}
			>
				Menü {isOpen ? <CgCloseO /> : <CgMenuRound />}
			</motion.button>
			<AnimatePresence>
				{isOpen && (
					<motion.ul
						className="main-navigation__list"
						variants={listVariants}
						initial="closed"
						animate="open"
						exit="closed"
						transition={{
							delayChildren: stagger(0.1),
						}}
					>
						{getMenuItems(linkTargets, pathname, isLoggedIn, isAdmin)}
					</motion.ul>
				)}
			</AnimatePresence>
		</nav>
	);
}

function getMenuItems(
	linkTargets: LinkTarget[],
	pathname: string,
	isLoggedIn = false,
	isAdmin = false
) {
	/*         <li>
            <Link className="main-navigation__link" href="/team">Team</Link>
          </li> */
	/* Alle Link-Elemente sollen die CSS-Klasse main-navigation__link
    erhalten, zusätzlich soll das Link-Element, das der aktuell angezeigten
    Seite entspricht, die Klasse main-navigation__link--current erhalten */

	/* Der der aktuellen Seite entsprechend Link soll das attribut aria-current="page"
		haben, alle anderen Links sollen das Attribut gar nicht haben.
		https://tink.uk/using-the-aria-current-attribute/  */

	const listItemVariants = {
		closed: { opacity: 0, x: -100 },
		open: { opacity: 1, x: 0 },
	};

	return linkTargets
		.filter(({ isPrivate, url }) => {
			if (!isPrivate) return true;
			if (url === '/admin') return isAdmin; // 👈 Nur Admins sehen diesen Link
			return isLoggedIn;
		})
		.map(({ url, text }) => {
			const isCurrentPage = url === pathname;
			const cssClasses = `main-navigation__link ${
				isCurrentPage ? 'main-navigation__link--current' : ''
			}`;

			return (
				<motion.li
					key={url}
					variants={listItemVariants}
					transition={{ duration: 0.05 }}
				>
					<MotionLink
						className={cssClasses}
						href={url}
						aria-current={isCurrentPage ? 'page' : undefined}
						whileHover={{ scale: 1.1 }}
						whileFocus={{ scale: 1.1 }}
					>
						{text}
					</MotionLink>
				</motion.li>
			);
		});
}
