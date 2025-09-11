import Link from 'next/link';
import Image from 'next/image';

// Mock news data - in a real app, this would come from a news API
const newsArticles = [
	{
		id: 1,
		title: "Next.js 15 Released with Major Performance Improvements",
		excerpt: "The latest version of Next.js brings significant performance enhancements and new features for developers.",
		content: "Next.js 15 introduces Turbopack as the default bundler, improved server components, and enhanced developer experience. The new version focuses on faster builds and better performance optimization.",
		author: "Vercel Team",
		publishedAt: "2024-01-20T10:00:00Z",
		category: "Technology",
		readTime: "5 min",
		image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=250&fit=crop",
		tags: ["nextjs", "javascript", "react", "performance"]
	},
	{
		id: 2,
		title: "React Server Components: The Future of Web Development",
		excerpt: "Explore how React Server Components are revolutionizing the way we build web applications.",
		content: "React Server Components allow developers to render components on the server, reducing client-side JavaScript and improving performance. This approach enables better SEO and faster initial page loads.",
		author: "React Team",
		publishedAt: "2024-01-18T14:30:00Z",
		category: "Technology",
		readTime: "7 min",
		image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop",
		tags: ["react", "server-components", "performance", "seo"]
	},
	{
		id: 3,
		title: "The Rise of Edge Computing in Web Development",
		excerpt: "How edge computing is changing the landscape of web development and deployment strategies.",
		content: "Edge computing brings computation closer to users, reducing latency and improving performance. This technology is becoming increasingly important for modern web applications.",
		author: "Tech News",
		publishedAt: "2024-01-16T09:15:00Z",
		category: "Technology",
		readTime: "6 min",
		image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=250&fit=crop",
		tags: ["edge-computing", "performance", "deployment", "cloud"]
	},
	{
		id: 4,
		title: "TypeScript 5.0: Enhanced Type Safety and Performance",
		excerpt: "Discover the new features and improvements in TypeScript 5.0 that make development more efficient.",
		content: "TypeScript 5.0 introduces new type system features, improved performance, and better developer tooling. These enhancements make TypeScript even more powerful for large-scale applications.",
		author: "Microsoft",
		publishedAt: "2024-01-14T11:45:00Z",
		category: "Technology",
		readTime: "8 min",
		image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400&h=250&fit=crop",
		tags: ["typescript", "javascript", "types", "development"]
	},
	{
		id: 5,
		title: "WebAssembly: Bringing Native Performance to the Web",
		excerpt: "Learn how WebAssembly is enabling high-performance applications to run in web browsers.",
		content: "WebAssembly (WASM) allows developers to run code written in languages like C, C++, and Rust in web browsers with near-native performance. This opens up new possibilities for web applications.",
		author: "Web Standards",
		publishedAt: "2024-01-12T16:20:00Z",
		category: "Technology",
		readTime: "9 min",
		image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=250&fit=crop",
		tags: ["webassembly", "performance", "web", "native"]
	}
];

export default function News() {
	const currentTime = new Date().toLocaleString();

	return (
		<div className="max-w-6xl mx-auto">
			<div className="learning-card">
				<span className="concept-badge">Incremental Static Regeneration (ISR)</span>
				<h1 className="text-3xl font-bold mb-6">News - ISR Demo</h1>

				<div className="mb-8">
					<p className="text-lg text-gray-600 mb-4">
						This page demonstrates Incremental Static Regeneration (ISR). The content is statically generated at build time
						but can be updated incrementally without rebuilding the entire site.
					</p>

					<div className="code-example mb-4">
						<pre><code>{`// This page uses ISR with revalidate: 60 (60 seconds)
// Content is cached but can be updated in the background
// Perfect for content that changes occasionally`}</code></pre>
					</div>

					<div className="bg-green-50 p-4 rounded-lg border border-green-200 mb-4">
						<h3 className="font-semibold text-green-800 mb-2">ISR Benefits:</h3>
						<ul className="text-green-700 text-sm space-y-1">
							<li>• ⚡ Fast static performance</li>
							<li>• 🔄 Automatic content updates</li>
							<li>• 💰 Cost-effective hosting</li>
							<li>• 🛡️ Resilient to traffic spikes</li>
							<li>• 📈 Better SEO than pure SSR</li>
						</ul>
					</div>

					<div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
						<p className="text-orange-800 text-sm">
							<strong>Page generated at:</strong> {currentTime}
						</p>
						<p className="text-orange-700 text-sm mt-1">
							This page will regenerate automatically every 60 seconds if there are requests.
						</p>
					</div>
				</div>

				<h2 className="text-2xl font-semibold mb-6">Latest Technology News</h2>
				<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
					{newsArticles.map((article) => (
						<div key={article.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
							<Image
								src={article.image}
								alt={article.title}
								className="w-full h-48 object-cover"
								width={400}
								height={250}
							/>
							<div className="p-4">
								<div className="flex items-center justify-between mb-2">
									<span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
										{article.category}
									</span>
									<span className="text-xs text-gray-500">{article.readTime}</span>
								</div>
								<h3 className="text-lg font-semibold text-gray-900 mb-2">
									<Link
										href={`/news/${article.id}`}
										className="hover:text-orange-600 transition-colors"
									>
										{article.title}
									</Link>
								</h3>
								<p className="text-gray-600 text-sm mb-3">{article.excerpt}</p>
								<div className="flex items-center justify-between text-xs text-gray-500">
									<span>By {article.author}</span>
									<span>{new Date(article.publishedAt).toLocaleDateString()}</span>
								</div>
								<div className="mt-3 flex flex-wrap gap-1">
									{article.tags.map((tag) => (
										<span
											key={tag}
											className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
										>
											{tag}
										</span>
									))}
								</div>
								<Link
									href={`/news/${article.id}`}
									className="inline-block mt-4 text-orange-600 hover:text-orange-700 font-medium text-sm"
								>
									Read More →
								</Link>
							</div>
						</div>
					))}
				</div>

				<div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
					<h3 className="font-semibold text-blue-800 mb-2">When to Use ISR:</h3>
					<ul className="text-blue-700 text-sm space-y-1">
						<li>• News articles and blog posts</li>
						<li>• Product catalogs with occasional updates</li>
						<li>• Documentation sites</li>
						<li>• Marketing pages with dynamic content</li>
						<li>• Any content that benefits from caching but needs updates</li>
					</ul>
				</div>

				<div className="mt-6 p-4 bg-purple-50 rounded-lg border border-purple-200">
					<h3 className="font-semibold text-purple-800 mb-2">ISR Configuration:</h3>
					<div className="code-example text-sm">
						<pre><code>{`// In your page component
export const revalidate = 60; // Revalidate every 60 seconds

// Or in getStaticProps (Pages Router)
export async function getStaticProps() {
  return {
    props: { data },
    revalidate: 60 // Revalidate every 60 seconds
  };
}`}</code></pre>
					</div>
				</div>
			</div>
		</div>
	);
}

// ISR Configuration - revalidate every 60 seconds
export const revalidate = 60;
