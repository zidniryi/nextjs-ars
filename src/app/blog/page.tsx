import Link from 'next/link';

// Mock data - in a real app, this would come from a CMS or database
const blogPosts = [
	{
		id: 1,
		title: "Understanding Next.js Static Site Generation",
		excerpt: "Learn how SSG works and when to use it for optimal performance.",
		date: "2024-01-15",
		slug: "understanding-nextjs-ssg"
	},
	{
		id: 2,
		title: "Server-Side Rendering vs Static Generation",
		excerpt: "Compare SSR and SSG to choose the right rendering strategy.",
		date: "2024-01-10",
		slug: "ssr-vs-ssg-comparison"
	},
	{
		id: 3,
		title: "Dynamic Routing in Next.js",
		excerpt: "Master dynamic routes and catch-all routes for flexible navigation.",
		date: "2024-01-05",
		slug: "dynamic-routing-nextjs"
	}
];

export default function Blog() {
	return (
		<div className="max-w-4xl mx-auto">
			<div className="learning-card">
				<span className="concept-badge">Static Site Generation (SSG)</span>
				<h1 className="text-3xl font-bold mb-6">Blog - Static Site Generation</h1>

				<div className="mb-8">
					<p className="text-lg text-gray-600 mb-4">
						This page demonstrates Static Site Generation (SSG). The content is pre-rendered at build time,
						making it extremely fast for users and great for SEO.
					</p>

					<div className="code-example mb-4">
            // This page is statically generated at build time<br />
            // No server-side processing needed for each request
					</div>

					<div className="bg-green-50 p-4 rounded-lg border border-green-200">
						<h3 className="font-semibold text-green-800 mb-2">SSG Benefits:</h3>
						<ul className="text-green-700 text-sm space-y-1">
							<li>• ⚡ Lightning fast page loads</li>
							<li>• 🔍 Excellent SEO performance</li>
							<li>• 💰 Reduced server costs</li>
							<li>• 🛡️ Better security (no server-side vulnerabilities)</li>
						</ul>
					</div>
				</div>

				<h2 className="text-2xl font-semibold mb-6">Blog Posts</h2>
				<div className="space-y-6">
					{blogPosts.map((post) => (
						<div key={post.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
							<div className="flex justify-between items-start mb-3">
								<h3 className="text-xl font-semibold text-gray-900">
									<Link
										href={`/blog/${post.slug}`}
										className="hover:text-orange-600 transition-colors"
									>
										{post.title}
									</Link>
								</h3>
								<span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
									{post.date}
								</span>
							</div>
							<p className="text-gray-600 mb-4">{post.excerpt}</p>
							<Link
								href={`/blog/${post.slug}`}
								className="inline-block text-orange-600 hover:text-orange-700 font-medium"
							>
								Read more →
							</Link>
						</div>
					))}
				</div>

				<div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
					<h3 className="font-semibold text-blue-800 mb-2">When to Use SSG:</h3>
					<ul className="text-blue-700 text-sm space-y-1">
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
