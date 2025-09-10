'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';

const Navigation = () => {
	const pathname = usePathname();

	const navItems = [
		{href: '/', label: 'Home'},
		{href: '/about', label: 'About'},
		{href: '/blog', label: 'Blog (SSG)'},
		{href: '/users', label: 'Users (SSR)'},
		{href: '/products', label: 'Products'},
		{href: '/news', label: 'News (ISR)'},
		{href: '/data-fetching', label: 'Data Fetching'},
		{href: '/api-demo', label: 'API Demo'},
		{href: '/dashboard', label: 'Dashboard'},
		{href: '/deployment', label: 'Deployment'},
		{href: '/advanced', label: 'Advanced'},
	];

	return (
		<nav className="bg-white shadow-lg border-b border-orange-200">
			<div className="container mx-auto px-4">
				<div className="flex justify-between items-center py-4">
					<Link href="/" className="text-2xl font-bold text-orange-600">
						Next.js Learning
					</Link>
					<div className="flex space-x-6">
						{navItems.map((item) => (
							<Link
								key={item.href}
								href={item.href}
								className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${pathname === item.href
									? 'bg-orange-100 text-orange-700'
									: 'text-gray-600 hover:text-orange-600 hover:bg-orange-50'
									}`}
							>
								{item.label}
							</Link>
						))}
					</div>
				</div>
			</div>
		</nav>
	);
};

export default Navigation;
