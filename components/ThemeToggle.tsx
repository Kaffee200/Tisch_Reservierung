'use client';

import { useEffect, useState } from 'react';

export default function ThemeToggle() {
	const [isDark, setIsDark] = useState(false);

	useEffect(() => {
		const root = window.document.documentElement;
		const savedTheme = localStorage.getItem('theme');

		if (savedTheme === 'dark') {
			root.classList.add('dark');
			setIsDark(true);
		}

		if (savedTheme === 'light') {
			root.classList.remove('dark');
			setIsDark(false);
		}
	}, []);

	const toggleTheme = () => {
		const root = window.document.documentElement;
		if (isDark) {
			root.classList.remove('dark');
			localStorage.setItem('theme', 'light');
		} else {
			root.classList.add('dark');
			localStorage.setItem('theme', 'dark');
		}
		setIsDark(!isDark);
	};

	return (
		<button
			onClick={toggleTheme}
			className="ml-auto px-3 py-1 rounded bg-gray-200 dark:bg-gray-700 text-black dark:text-white"
		>
			{isDark ? '🌞 Light Mode' : '🌙 Dark Mode'}
		</button>
	);
}
