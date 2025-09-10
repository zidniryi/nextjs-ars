'use client';

import {useState, useEffect} from 'react';
import Link from 'next/link';

export default function Dashboard() {
	const [user, setUser] = useState<any>(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		// Simulate fetching user data
		const fetchUser = async () => {
			try {
				// In a real app, this would be an API call
				await new Promise(resolve => setTimeout(resolve, 1000));
				setUser({
					name: 'John Doe',
					email: 'john@example.com',
					role: 'user',
					lastLogin: new Date().toISOString()
				});
			} catch (error) {
				console.error('Failed to fetch user data:', error);
			} finally {
				setLoading(false);
			}
		};

		fetchUser();
	}, []);

	if (loading) {
		return (
			<div className="max-w-4xl mx-auto">
				<div className="learning-card">
					<div className="animate-pulse">
						<div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
						<div className="h-4 bg-gray-200 rounded w-1/2 mb-8"></div>
						<div className="space-y-4">
							<div className="h-4 bg-gray-200 rounded"></div>
							<div className="h-4 bg-gray-200 rounded w-3/4"></div>
							<div className="h-4 bg-gray-200 rounded w-1/2"></div>
						</div>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className="max-w-6xl mx-auto">
			<div className="learning-card">
				<span className="concept-badge">Middleware Protected Route</span>
				<h1 className="text-3xl font-bold mb-6">Dashboard</h1>

				<div className="mb-8">
					<p className="text-lg text-gray-600 mb-4">
						This page is protected by Next.js middleware. Only authenticated users can access it.
						The middleware checks for authentication before allowing access to this route.
					</p>

					<div className="bg-green-50 p-4 rounded-lg border border-green-200">
						<h3 className="font-semibold text-green-800 mb-2">Authentication Status:</h3>
						<p className="text-green-700">✅ You are authenticated and can access this page!</p>
					</div>
				</div>

				{user && (
					<div className="grid md:grid-cols-2 gap-8 mb-8">
						<div className="bg-white border border-gray-200 rounded-lg p-6">
							<h2 className="text-xl font-semibold mb-4">User Information</h2>
							<div className="space-y-3">
								<div>
									<span className="font-medium text-gray-700">Name:</span>
									<span className="ml-2 text-gray-900">{user.name}</span>
								</div>
								<div>
									<span className="font-medium text-gray-700">Email:</span>
									<span className="ml-2 text-gray-900">{user.email}</span>
								</div>
								<div>
									<span className="font-medium text-gray-700">Role:</span>
									<span className="ml-2 text-gray-900 capitalize">{user.role}</span>
								</div>
								<div>
									<span className="font-medium text-gray-700">Last Login:</span>
									<span className="ml-2 text-gray-900">
										{new Date(user.lastLogin).toLocaleString()}
									</span>
								</div>
							</div>
						</div>

						<div className="bg-white border border-gray-200 rounded-lg p-6">
							<h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
							<div className="space-y-3">
								<Link
									href="/profile"
									className="block w-full bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition-colors text-center"
								>
									View Profile
								</Link>
								<Link
									href="/settings"
									className="block w-full bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors text-center"
								>
									Settings
								</Link>
								<button
									onClick={() => {
										// Simulate logout
										document.cookie = 'auth-token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
										window.location.href = '/';
									}}
									className="block w-full bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors"
								>
									Logout
								</button>
							</div>
						</div>
					</div>
				)}

				<div className="grid md:grid-cols-3 gap-6">
					<div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
						<h3 className="font-semibold text-blue-800 mb-2">Middleware Features</h3>
						<ul className="text-blue-700 text-sm space-y-1">
							<li>• Authentication checking</li>
							<li>• Request logging</li>
							<li>• Security headers</li>
							<li>• Rate limiting</li>
						</ul>
					</div>

					<div className="bg-green-50 border border-green-200 rounded-lg p-6">
						<h3 className="font-semibold text-green-800 mb-2">Protected Routes</h3>
						<ul className="text-green-700 text-sm space-y-1">
							<li>• /dashboard (authenticated)</li>
							<li>• /admin (admin only)</li>
							<li>• /profile (authenticated)</li>
							<li>• /settings (authenticated)</li>
						</ul>
					</div>

					<div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
						<h3 className="font-semibold text-purple-800 mb-2">Middleware Benefits</h3>
						<ul className="text-purple-700 text-sm space-y-1">
							<li>• Centralized auth logic</li>
							<li>• Performance optimization</li>
							<li>• Security enhancements</li>
							<li>• Request/response modification</li>
						</ul>
					</div>
				</div>

				<div className="mt-8 p-4 bg-orange-50 rounded-lg border border-orange-200">
					<h3 className="font-semibold text-orange-800 mb-2">How to Test Middleware:</h3>
					<div className="text-orange-700 text-sm space-y-1">
						<p>1. Try accessing <Link href="/admin" className="underline">/admin</Link> (requires admin role)</p>
						<p>2. Clear cookies and try accessing this page again</p>
						<p>3. Check browser dev tools for custom headers</p>
						<p>4. Look at server logs for middleware activity</p>
					</div>
				</div>
			</div>
		</div>
	);
}

