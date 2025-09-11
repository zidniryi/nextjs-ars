import {notFound} from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

// Mock news data - in a real app, this would come from a news API
const newsArticles = {
	"1": {
		id: 1,
		title: "Next.js 15 Released with Major Performance Improvements",
		excerpt: "The latest version of Next.js brings significant performance enhancements and new features for developers.",
		content: `
      <h2>What's New in Next.js 15</h2>
      <p>Next.js 15 represents a major milestone in the framework's evolution, bringing significant performance improvements and developer experience enhancements.</p>
      
      <h3>Turbopack as Default</h3>
      <p>One of the most significant changes is the adoption of Turbopack as the default bundler. Turbopack, built in Rust, offers:</p>
      <ul>
        <li>Up to 10x faster builds than Webpack</li>
        <li>Improved hot reload performance</li>
        <li>Better memory efficiency</li>
        <li>Native support for modern JavaScript features</li>
      </ul>
      
      <h3>Enhanced Server Components</h3>
      <p>Server Components have been improved with better error handling, more intuitive APIs, and enhanced performance optimizations.</p>
      
      <h3>Developer Experience Improvements</h3>
      <p>The development experience has been significantly enhanced with better error messages, improved debugging tools, and more intuitive APIs.</p>
    `,
		author: "Vercel Team",
		publishedAt: "2024-01-20T10:00:00Z",
		category: "Technology",
		readTime: "5 min",
		image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop",
		tags: ["nextjs", "javascript", "react", "performance"]
	},
	"2": {
		id: 2,
		title: "React Server Components: The Future of Web Development",
		excerpt: "Explore how React Server Components are revolutionizing the way we build web applications.",
		content: `
      <h2>Understanding React Server Components</h2>
      <p>React Server Components represent a paradigm shift in how we think about rendering React applications. Unlike traditional client-side rendering, Server Components run on the server and send the rendered output to the client.</p>
      
      <h3>Key Benefits</h3>
      <ul>
        <li><strong>Reduced Bundle Size:</strong> Server Components don&apos;t increase your JavaScript bundle</li>
        <li><strong>Better Performance:</strong> Faster initial page loads and improved Core Web Vitals</li>
        <li><strong>Enhanced SEO:</strong> Content is rendered on the server, making it immediately available to search engines</li>
        <li><strong>Direct Database Access:</strong> Server Components can directly access databases and APIs</li>
      </ul>
      
      <h3>When to Use Server Components</h3>
      <p>Server Components are ideal for:</p>
      <ul>
        <li>Data fetching and database queries</li>
        <li>Static content that doesn&apos;t need interactivity</li>
        <li>Content that benefits from server-side rendering</li>
        <li>Components that use server-only APIs</li>
      </ul>
      
      <h3>Migration Strategy</h3>
      <p>Migrating to Server Components can be done incrementally. Start with data-heavy components and gradually move more components to the server as needed.</p>
    `,
		author: "React Team",
		publishedAt: "2024-01-18T14:30:00Z",
		category: "Technology",
		readTime: "7 min",
		image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=400&fit=crop",
		tags: ["react", "server-components", "performance", "seo"]
	},
	"3": {
		id: 3,
		title: "The Rise of Edge Computing in Web Development",
		excerpt: "How edge computing is changing the landscape of web development and deployment strategies.",
		content: `
      <h2>What is Edge Computing?</h2>
      <p>Edge computing is a distributed computing paradigm that brings computation and data storage closer to the sources of data. In web development, this means running code closer to users for better performance.</p>
      
      <h3>Benefits for Web Applications</h3>
      <ul>
        <li><strong>Reduced Latency:</strong> Faster response times by processing requests closer to users</li>
        <li><strong>Improved Performance:</strong> Better Core Web Vitals and user experience</li>
        <li><strong>Global Distribution:</strong> Serve content from multiple locations worldwide</li>
        <li><strong>Cost Efficiency:</strong> Reduced bandwidth costs and server load</li>
      </ul>
      
      <h3>Edge Computing Platforms</h3>
      <p>Popular platforms for edge computing include:</p>
      <ul>
        <li><strong>Vercel Edge Functions:</strong> Serverless functions running at the edge</li>
        <li><strong>Cloudflare Workers:</strong> JavaScript runtime at the edge</li>
        <li><strong>Netlify Edge Functions:</strong> Edge-side logic for static sites</li>
        <li><strong>AWS Lambda@Edge:</strong> Run code closer to users</li>
      </ul>
      
      <h3>Use Cases</h3>
      <p>Edge computing is particularly useful for:</p>
      <ul>
        <li>API routes and serverless functions</li>
        <li>Authentication and authorization</li>
        <li>Content personalization</li>
        <li>A/B testing and feature flags</li>
        <li>Image optimization and transformations</li>
      </ul>
    `,
		author: "Tech News",
		publishedAt: "2024-01-16T09:15:00Z",
		category: "Technology",
		readTime: "6 min",
		image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=600&h=400&fit=crop",
		tags: ["edge-computing", "performance", "deployment", "cloud"]
	},
	"4": {
		id: 4,
		title: "TypeScript 5.0: Enhanced Type Safety and Performance",
		excerpt: "Discover the new features and improvements in TypeScript 5.0 that make development more efficient.",
		content: `
      <h2>TypeScript 5.0 Overview</h2>
      <p>TypeScript 5.0 brings significant improvements to the type system, compiler performance, and developer experience. This release focuses on making TypeScript more powerful and easier to use.</p>
      
      <h3>New Type System Features</h3>
      <ul>
        <li><strong>Decorators:</strong> Standard decorator support for classes and methods</li>
        <li><strong>const Type Parameters:</strong> More precise type inference for generic parameters</li>
        <li><strong>Improved Template Literal Types:</strong> Better string manipulation types</li>
        <li><strong>Enhanced Union Types:</strong> More flexible union type handling</li>
      </ul>
      
      <h3>Performance Improvements</h3>
      <p>TypeScript 5.0 includes several performance optimizations:</p>
      <ul>
        <li>Faster compilation times</li>
        <li>Reduced memory usage</li>
        <li>Better incremental compilation</li>
        <li>Improved IDE responsiveness</li>
      </ul>
      
      <h3>Developer Experience</h3>
      <p>Enhanced developer experience features include:</p>
      <ul>
        <li>Better error messages</li>
        <li>Improved IntelliSense</li>
        <li>Enhanced refactoring tools</li>
        <li>Better integration with modern build tools</li>
      </ul>
    `,
		author: "Microsoft",
		publishedAt: "2024-01-14T11:45:00Z",
		category: "Technology",
		readTime: "8 min",
		image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=600&h=400&fit=crop",
		tags: ["typescript", "javascript", "types", "development"]
	},
	"5": {
		id: 5,
		title: "WebAssembly: Bringing Native Performance to the Web",
		excerpt: "Learn how WebAssembly is enabling high-performance applications to run in web browsers.",
		content: `
      <h2>What is WebAssembly?</h2>
      <p>WebAssembly (WASM) is a binary instruction format for a stack-based virtual machine. It&apos;s designed as a portable compilation target for programming languages, enabling deployment on the web for client and server applications.</p>
      
      <h3>Key Advantages</h3>
      <ul>
        <li><strong>Near-Native Performance:</strong> Execute code at near-native speed</li>
        <li><strong>Language Agnostic:</strong> Compile from C, C++, Rust, Go, and more</li>
        <li><strong>Secure:</strong> Sandboxed execution environment</li>
        <li><strong>Portable:</strong> Runs on any platform with a WASM runtime</li>
      </ul>
      
      <h3>Use Cases</h3>
      <p>WebAssembly is particularly useful for:</p>
      <ul>
        <li>Image and video processing</li>
        <li>Game engines and graphics</li>
        <li>Scientific computing</li>
        <li>Cryptographic operations</li>
        <li>Data compression and decompression</li>
        <li>Machine learning inference</li>
      </ul>
      
      <h3>Integration with Web Technologies</h3>
      <p>WebAssembly integrates seamlessly with existing web technologies:</p>
      <ul>
        <li>Can be called from JavaScript</li>
        <li>Access to Web APIs through JavaScript</li>
        <li>Works with modern build tools</li>
        <li>Supported by all major browsers</li>
      </ul>
    `,
		author: "Web Standards",
		publishedAt: "2024-01-12T16:20:00Z",
		category: "Technology",
		readTime: "9 min",
		image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop",
		tags: ["webassembly", "performance", "web", "native"]
	}
};

interface PageProps {
	params: Promise<{
		id: string;
	}>;
}

export default async function NewsArticle({params}: PageProps) {
	const {id} = await params;
	const article = newsArticles[id as keyof typeof newsArticles];
	const currentTime = new Date().toLocaleString();

	if (!article) {
		notFound();
	}

	return (
		<div className="max-w-4xl mx-auto">
			<div className="learning-card">
				<span className="concept-badge">ISR with Dynamic Routes</span>

				<div className="mb-6">
					<Link
						href="/news"
						className="text-orange-600 hover:text-orange-700 font-medium mb-4 inline-block"
					>
						← Back to News
					</Link>
				</div>

				<div className="mb-6">
					<div className="flex items-center justify-between mb-4">
						<span className="text-sm bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
							{article.category}
						</span>
						<span className="text-sm text-gray-500">{article.readTime}</span>
					</div>

					<h1 className="text-3xl font-bold text-gray-900 mb-4">{article.title}</h1>

					<div className="flex items-center text-sm text-gray-500 mb-6">
						<span>By {article.author}</span>
						<span className="mx-2">•</span>
						<span>{new Date(article.publishedAt).toLocaleDateString()}</span>
					</div>

					<Image
						src={article.image}
						alt={article.title}
						className="w-full h-64 object-cover rounded-lg mb-6"
						width={600}
						height={400}
					/>
				</div>

				<div
					className="prose max-w-none mb-8"
					dangerouslySetInnerHTML={{__html: article.content}}
				/>

				<div className="flex flex-wrap gap-2 mb-8">
					{article.tags.map((tag) => (
						<span
							key={tag}
							className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm"
						>
							{tag}
						</span>
					))}
				</div>

				<div className="mt-8 p-4 bg-green-50 rounded-lg border border-green-200">
					<h3 className="font-semibold text-green-800 mb-2">ISR Information:</h3>
					<div className="text-green-700 text-sm space-y-1">
						<p><strong>Revalidation:</strong> Every 60 seconds</p>
						<p><strong>Generated at:</strong> {currentTime}</p>
						<p><strong>Type:</strong> Incremental Static Regeneration</p>
						<p><strong>Benefits:</strong> Fast performance with automatic updates</p>
					</div>
				</div>
			</div>
		</div>
	);
}

// Generate static params for all news articles
export async function generateStaticParams() {
	return Object.keys(newsArticles).map((id) => ({
		id,
	}));
}

// ISR Configuration - revalidate every 60 seconds
export const revalidate = 60;
