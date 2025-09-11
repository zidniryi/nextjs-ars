import Link from 'next/link';
import Avatar from '@/components/Avatar';

// Mock API function - simulates fetching data from a database
async function getUsers() {
	// Simulate API delay
	const response = await fetch('https://jsonplaceholder.typicode.com/users');
	const data = await response.json();
	return data;
}

export default async function Users() {
	// This function runs on the server for each request
	const users = await getUsers();
	const currentTime = new Date().toLocaleString();

	return (
		<div className="max-w-6xl mx-auto">
			<div className="learning-card">
				<span className="concept-badge">Server-Side Rendering (SSR)</span>
				<h1 className="text-3xl font-bold mb-6">Users - Server-Side Rendering</h1>

				<div className="mb-8">
					<p className="text-lg text-gray-600 mb-4">
						This page demonstrates Server-Side Rendering (SSR). The data is fetched on the server for each request,
						ensuring users always see the most up-to-date information.
					</p>

					<div className="code-example mb-4">
            // This page is rendered on the server for each request<br />
            // Data is fetched fresh every time<br />
            // Perfect for real-time or user-specific content
					</div>

					<div className="bg-blue-50 p-4 rounded-lg border border-blue-200 mb-4">
						<h3 className="font-semibold text-blue-800 mb-2">SSR Benefits:</h3>
						<ul className="text-blue-700 text-sm space-y-1">
							<li>• 🔄 Always up-to-date data</li>
							<li>• 👤 Personalized content</li>
							<li>• 🔍 Good SEO (content is server-rendered)</li>
							<li>• 🛡️ Secure data handling</li>
						</ul>
					</div>

					<div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
						<p className="text-orange-800 text-sm">
							<strong>Page rendered at:</strong> {currentTime}
						</p>
						<p className="text-orange-700 text-sm mt-1">
							This timestamp updates on every page refresh, demonstrating SSR behavior.
						</p>
					</div>
				</div>

				<h2 className="text-2xl font-semibold mb-6">User Directory</h2>
				<div className="grid md:grid-cols-2 gap-6">
					{users.map((user: any) => (
						<div key={user.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
							<div className="flex items-center mb-4">
								<Avatar
									src={user.avatar}
									alt={user.name}
									width={48}
									height={48}
									className="w-12 h-12 rounded-full mr-4"
								/>
								<div>
									<h3 className="text-lg font-semibold text-gray-900">
										<Link
											href={`/users/${user.id}`}
											className="hover:text-orange-600 transition-colors"
										>
											{user.name}
										</Link>
									</h3>
									<p className="text-gray-600">{user.role}</p>
								</div>
							</div>
							<div className="space-y-2 text-sm text-gray-600">
								<p><strong>Email:</strong> {user.email}</p>
								<p><strong>Last Active:</strong> {new Date(user.lastActive).toLocaleString()}</p>
							</div>
							<Link
								href={`/users/${user.id}`}
								className="inline-block mt-4 text-orange-600 hover:text-orange-700 font-medium"
							>
								View Profile →
							</Link>
						</div>
					))}
				</div>

				<div className="mt-8 p-4 bg-green-50 rounded-lg border border-green-200">
					<h3 className="font-semibold text-green-800 mb-2">When to Use SSR:</h3>
					<ul className="text-green-700 text-sm space-y-1">
						<li>• User dashboards and profiles</li>
						<li>• Real-time data (stock prices, weather)</li>
						<li>• Personalized content</li>
						<li>• E-commerce with inventory tracking</li>
						<li>• Any content that changes frequently</li>
					</ul>
				</div>
			</div>
		</div>
	);
}
