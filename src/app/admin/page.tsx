'use client';

import {useState, useEffect} from 'react';
import Link from 'next/link';

export default function AdminPanel() {
	const [stats, setStats] = useState<Record<string, number> | null>(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		// Simulate fetching admin stats
		const fetchStats = async () => {
			try {
				await new Promise(resolve => setTimeout(resolve, 1000));
				setStats({
					totalUsers: 1247,
					totalPosts: 89,
					totalViews: 45678,
					activeUsers: 234
				});
			} catch (error) {
				console.error('Failed to fetch admin stats:', error);
			} finally {
				setLoading(false);
			}
		};

		fetchStats();
	}, []);

	if (loading) {
		return (
			<div className="max-w-6xl mx-auto">
				<div className="learning-card">
					<div className="animate-pulse">
						<div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
						<div className="h-4 bg-gray-200 rounded w-1/2 mb-8"></div>
						<div className="grid md:grid-cols-4 gap-4">
							{[1, 2, 3, 4].map((i) => (
								<div key={i} className="h-24 bg-gray-200 rounded"></div>
							))}
						</div>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className="max-w-6xl mx-auto">
			<div className="learning-card">
				<span className="concept-badge">Admin-Only Route (Middleware Protected)</span>
				<h1 className="text-3xl font-bold mb-6">Admin Panel</h1>

				<div className="mb-8">
					<p className="text-lg text-gray-600 mb-4">
						This page is protected by Next.js middleware and requires admin privileges.
						The middleware checks both authentication and admin role before allowing access.
					</p>

					<div className="bg-red-50 p-4 rounded-lg border border-red-200">
						<h3 className="font-semibold text-red-800 mb-2">Admin Access:</h3>
						<p className="text-red-700">🔒 You have admin privileges and can access this restricted area!</p>
					</div>
				</div>

				{stats && (
					<div className="grid md:grid-cols-4 gap-6 mb-8">
						<div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
							<h3 className="text-2xl font-bold text-blue-600 mb-2">{stats.totalUsers.toLocaleString()}</h3>
							<p className="text-blue-800">Total Users</p>
						</div>
						<div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
							<h3 className="text-2xl font-bold text-green-600 mb-2">{stats.totalPosts}</h3>
							<p className="text-green-800">Total Posts</p>
						</div>
						<div className="bg-purple-50 border border-purple-200 rounded-lg p-6 text-center">
							<h3 className="text-2xl font-bold text-purple-600 mb-2">{stats.totalViews.toLocaleString()}</h3>
							<p className="text-purple-800">Total Views</p>
						</div>
						<div className="bg-orange-50 border border-orange-200 rounded-lg p-6 text-center">
							<h3 className="text-2xl font-bold text-orange-600 mb-2">{stats.activeUsers}</h3>
							<p className="text-orange-800">Active Users</p>
						</div>
					</div>
				)}

				<div className="grid md:grid-cols-2 gap-8">
					<div className="bg-white border border-gray-200 rounded-lg p-6">
						<h2 className="text-xl font-semibold mb-4">Admin Actions</h2>
						<div className="space-y-3">
							<button className="w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors">
								Manage Users
							</button>
							<button className="w-full bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition-colors">
								Moderate Content
							</button>
							<button className="w-full bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600 transition-colors">
								System Settings
							</button>
							<button className="w-full bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors">
								View Logs
							</button>
						</div>
					</div>

					<div className="bg-white border border-gray-200 rounded-lg p-6">
						<h2 className="text-xl font-semibold mb-4">Quick Links</h2>
						<div className="space-y-3">
							<Link
								href="/dashboard"
								className="block w-full bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors text-center"
							>
								Back to Dashboard
							</Link>
							<Link
								href="/api/users"
								className="block w-full bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition-colors text-center"
							>
								View Users API
							</Link>
							<Link
								href="/api/posts"
								className="block w-full bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-600 transition-colors text-center"
							>
								View Posts API
							</Link>
						</div>
					</div>
				</div>

				<div className="mt-8 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
					<h3 className="font-semibold text-yellow-800 mb-2">Middleware Protection:</h3>
					<div className="text-yellow-700 text-sm space-y-1">
						<p>• This route requires authentication AND admin role</p>
						<p>• Middleware checks cookies for user role</p>
						<p>• Non-admin users are redirected to /unauthorized</p>
						<p>• Unauthenticated users are redirected to /login</p>
					</div>
				</div>
			</div>
		</div>
	);
}
