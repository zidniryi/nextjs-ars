import Link from 'next/link';

// Interface for JSONPlaceholder post data
interface Post {
	userId: number;
	id: number;
	title: string;
	body: string;
}

// Fetch posts data at build time (SSG)
async function getPosts(): Promise<Post[]> {
	try {
		const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
			next: {revalidate: 3600} // Revalidate every hour
		});

		if (!response.ok) {
			throw new Error('Failed to fetch posts');
		}

		const posts = await response.json();
		// Limit to first 10 posts for better performance
		return posts.slice(0, 10);
	} catch (error) {
		console.error('Error fetching posts:', error);
		return [];
	}
}

// Helper function to create excerpt from body
function createExcerpt(body: string, maxLength: number = 150): string {
	const cleanBody = body.replace(/\\n/g, ' ').trim();
	return cleanBody.length > maxLength
		? cleanBody.substring(0, maxLength) + '...'
		: cleanBody;
}

export default async function Blog() {
	// Fetch posts data at build time (SSG)
	const posts = await getPosts();
	const buildTime = new Date().toLocaleString();

	return (
		<div className="max-w-4xl mx-auto">
			<div className="learning-card">
				<span className="concept-badge">Static Site Generation (SSG) + API Integration</span>
				<h1 className="text-3xl font-bold mb-6">Blog - Static Site Generation</h1>

				<div className="mb-8">
					<p className="text-lg text-gray-600 mb-4">
						This page demonstrates Static Site Generation (SSG) with real data from JSONPlaceholder API.
						The content is pre-rendered at build time, making it extremely fast for users and great for SEO.
					</p>

					<div className="code-example mb-4">
            // This page is statically generated at build time<br />
            // Data fetched from: https://jsonplaceholder.typicode.com/posts<br />
            // No server-side processing needed for each request
					</div>

					<div className="bg-green-50 p-4 rounded-lg border border-green-200">
						<h3 className="font-semibold text-green-800 mb-2">SSG Benefits:</h3>
						<ul className="text-green-700 text-sm space-y-1">
							<li>• ⚡ Lightning fast page loads</li>
							<li>• 🔍 Excellent SEO performance</li>
							<li>• 💰 Reduced server costs</li>
							<li>• 🛡️ Better security (no server-side vulnerabilities)</li>
							<li>• 📊 Real API data pre-rendered at build time</li>
						</ul>
					</div>
				</div>

				<h2 className="text-2xl font-semibold mb-6">Blog Posts ({posts.length} posts)</h2>
				<div className="space-y-6">
					{posts.map((post) => (
						<div key={post.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
							<div className="flex justify-between items-start mb-3">
								<h3 className="text-xl font-semibold text-gray-900">
									<Link
										href={`/blog/${post.id}`}
										className="hover:text-orange-600 transition-colors"
									>
										{post.title}
									</Link>
								</h3>
								<div className="flex flex-col items-end">
									<span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded mb-1">
										Post #{post.id}
									</span>
									<span className="text-xs text-gray-400">
										User {post.userId}
									</span>
								</div>
							</div>
							<p className="text-gray-600 mb-4">{createExcerpt(post.body)}</p>
							<Link
								href={`/blog/${post.id}`}
								className="inline-block text-orange-600 hover:text-orange-700 font-medium"
							>
								Read more →
							</Link>
						</div>
					))}
				</div>

				<div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
					<h3 className="font-semibold text-blue-800 mb-2">API Information:</h3>
					<p className="text-blue-700 text-sm mb-2">
						<strong>Data Source:</strong> JSONPlaceholder API (https://jsonplaceholder.typicode.com/posts)
					</p>
					<p className="text-blue-700 text-sm">
						<strong>Build Time:</strong> {buildTime}
					</p>
				</div>

				<div className="mt-4 p-4 bg-orange-50 rounded-lg border border-orange-200">
					<h3 className="font-semibold text-orange-800 mb-2">When to Use SSG:</h3>
					<ul className="text-orange-700 text-sm space-y-1">
						<li>• Blog posts and articles</li>
						<li>• Marketing pages</li>
						<li>• Documentation sites</li>
						<li>• E-commerce product catalogs</li>
						<li>• Any content that doesn't change frequently</li>
					</ul>
				</div>
			</div>
		</div>
	);
}