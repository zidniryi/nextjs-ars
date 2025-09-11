import {notFound} from 'next/navigation';
import Link from 'next/link';
import Avatar from '@/components/Avatar';

// Interface for JSONPlaceholder user data
interface JsonPlaceholderUser {
	id: number;
	name: string;
	username: string;
	email: string;
	address: {
		street: string;
		suite: string;
		city: string;
		zipcode: string;
		geo: {
			lat: string;
			lng: string;
		};
	};
	phone: string;
	website: string;
	company: {
		name: string;
		catchPhrase: string;
		bs: string;
	};
}

// Fetch user data from JSONPlaceholder API
async function getUser(id: string): Promise<JsonPlaceholderUser | null> {
	try {
		const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
			next: {revalidate: 3600} // Cache for 1 hour
		});

		if (!response.ok) {
			return null;
		}

		const user = await response.json();
		return user;
	} catch (error) {
		console.error('Error fetching user:', error);
		return null;
	}
}

interface PageProps {
	params: Promise<{
		id: string;
	}>;
}

export default async function UserProfile({params}: PageProps) {
	const {id} = await params;
	const user = await getUser(id);
	const currentTime = new Date().toLocaleString();

	if (!user) {
		notFound();
	}

	return (
		<div className="max-w-4xl mx-auto">
			<div className="learning-card">
				<span className="concept-badge">Dynamic Routes + SSR + API Integration</span>

				<div className="mb-6">
					<Link
						href="/users"
						className="text-orange-600 hover:text-orange-700 font-medium mb-4 inline-block"
					>
						← Back to Users
					</Link>
				</div>

				<div className="flex items-start space-x-6 mb-8">
					<Avatar
						src=""
						name={user.name}
						width={96}
						height={96}
						className="w-24 h-24 rounded-full"
					/>
					<div className="flex-1">
						<h1 className="text-3xl font-bold text-gray-900 mb-2">{user.name}</h1>
						<p className="text-xl text-gray-600 mb-2">@{user.username}</p>
						<p className="text-gray-500 mb-4">{user.company.name}</p>
						<div className="flex items-center text-sm text-gray-500">
							<span>ID: {user.id}</span>
							<span className="mx-2">•</span>
							<span>Website: {user.website}</span>
						</div>
					</div>
				</div>

				<div className="grid md:grid-cols-2 gap-8">
					<div>
						<h2 className="text-xl font-semibold mb-4">Company Information</h2>
						<div className="space-y-3 mb-6">
							<div className="p-4 bg-gray-50 rounded-lg">
								<h3 className="font-medium text-gray-900 mb-2">{user.company.name}</h3>
								<p className="text-gray-700 text-sm mb-2">{user.company.catchPhrase}</p>
								<p className="text-gray-600 text-sm">{user.company.bs}</p>
							</div>
						</div>

						<h2 className="text-xl font-semibold mb-4">Address</h2>
						<div className="p-4 bg-gray-50 rounded-lg">
							<p className="text-gray-700">
								{user.address.street}, {user.address.suite}<br />
								{user.address.city}, {user.address.zipcode}
							</p>
							<p className="text-gray-600 text-sm mt-2">
								Coordinates: {user.address.geo.lat}, {user.address.geo.lng}
							</p>
						</div>
					</div>

					<div>
						<h2 className="text-xl font-semibold mb-4">Contact Details</h2>
						<div className="space-y-3">
							<div className="border border-gray-200 rounded-lg p-4">
								<h3 className="font-medium text-gray-900 mb-2">Email</h3>
								<p className="text-gray-700">{user.email}</p>
							</div>
							<div className="border border-gray-200 rounded-lg p-4">
								<h3 className="font-medium text-gray-900 mb-2">Phone</h3>
								<p className="text-gray-700">{user.phone}</p>
							</div>
							<div className="border border-gray-200 rounded-lg p-4">
								<h3 className="font-medium text-gray-900 mb-2">Website</h3>
								<a
									href={`https://${user.website}`}
									target="_blank"
									rel="noopener noreferrer"
									className="text-blue-600 hover:text-blue-800"
								>
									{user.website}
								</a>
							</div>
						</div>
					</div>
				</div>

				<div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
					<h3 className="font-semibold text-blue-800 mb-2">API Information</h3>
					<p className="text-blue-700">
						<strong>Data Source:</strong> JSONPlaceholder API (https://jsonplaceholder.typicode.com/users/{id})
					</p>
				</div>

				<div className="mt-4 p-4 bg-orange-50 rounded-lg border border-orange-200">
					<p className="text-orange-800 text-sm">
						<strong>Page rendered at:</strong> {currentTime}
					</p>
					<p className="text-orange-700 text-sm mt-1">
						This profile page fetches real data from JSONPlaceholder API and is server-side rendered with caching.
					</p>
				</div>
			</div>
		</div>
	);
}
