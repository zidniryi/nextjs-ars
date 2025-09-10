import {notFound} from 'next/navigation';
import Link from 'next/link';

// Mock data - in a real app, this would come from a CMS or database
const blogPosts = {
	"understanding-nextjs-ssg": {
		id: 1,
		title: "Understanding Next.js Static Site Generation",
		content: `
      <h2>What is Static Site Generation?</h2>
      <p>Static Site Generation (SSG) is a rendering method where pages are pre-rendered at build time. This means the HTML is generated once when you build your application, and the same HTML is served to all users.</p>
      
      <h2>How SSG Works</h2>
      <p>When you build a Next.js application with SSG:</p>
      <ol>
        <li>Next.js runs your page components at build time</li>
        <li>It generates static HTML files for each page</li>
        <li>These files are served directly from a CDN</li>
        <li>No server-side processing is needed for each request</li>
      </ol>
      
      <h2>Benefits of SSG</h2>
      <ul>
        <li><strong>Performance:</strong> Pages load instantly since they're pre-rendered</li>
        <li><strong>SEO:</strong> Search engines can easily crawl static HTML</li>
        <li><strong>Cost-effective:</strong> No server processing means lower hosting costs</li>
        <li><strong>Reliability:</strong> Static files are more reliable than dynamic pages</li>
      </ul>
    `,
		date: "2024-01-15",
		author: "Next.js Team"
	},
	"ssr-vs-ssg-comparison": {
		id: 2,
		title: "Server-Side Rendering vs Static Generation",
		content: `
      <h2>SSR vs SSG: The Key Differences</h2>
      <p>Both SSR and SSG are server-side rendering techniques, but they differ in when the rendering happens.</p>
      
      <h2>Server-Side Rendering (SSR)</h2>
      <p>With SSR, pages are rendered on the server for each request:</p>
      <ul>
        <li>HTML is generated fresh for every request</li>
        <li>Perfect for dynamic, personalized content</li>
        <li>Requires server processing for each page load</li>
        <li>Good for real-time data</li>
      </ul>
      
      <h2>Static Site Generation (SSG)</h2>
      <p>With SSG, pages are pre-rendered at build time:</p>
      <ul>
        <li>HTML is generated once at build time</li>
        <li>Perfect for content that doesn't change often</li>
        <li>No server processing needed for page loads</li>
        <li>Excellent for performance and SEO</li>
      </ul>
      
      <h2>When to Use Each</h2>
      <p><strong>Use SSR when:</strong> You need real-time data, user-specific content, or frequently changing information.</p>
      <p><strong>Use SSG when:</strong> Your content is relatively static, you want maximum performance, or you're building a blog or marketing site.</p>
    `,
		date: "2024-01-10",
		author: "Next.js Team"
	},
	"dynamic-routing-nextjs": {
		id: 3,
		title: "Dynamic Routing in Next.js",
		content: `
      <h2>Understanding Dynamic Routes</h2>
      <p>Dynamic routes allow you to create pages with variable segments in the URL. This is perfect for blog posts, user profiles, or any content that follows a pattern.</p>
      
      <h2>Creating Dynamic Routes</h2>
      <p>In Next.js App Router, you create dynamic routes using square brackets:</p>
      <ul>
        <li><code>[id].tsx</code> - Single dynamic segment</li>
        <li><code>[...slug].tsx</code> - Catch-all routes</li>
        <li><code>[[...slug]].tsx</code> - Optional catch-all routes</li>
      </ul>
      
      <h2>Accessing Route Parameters</h2>
      <p>You can access route parameters in your page components using the <code>params</code> prop:</p>
      <pre><code>export default function Page({ params }: { params: { slug: string } }) {
  return &lt;div&gt;Post: {params.slug}&lt;/div&gt;
}</code></pre>
      
      <h2>Best Practices</h2>
      <ul>
        <li>Use descriptive parameter names</li>
        <li>Validate parameters before using them</li>
        <li>Handle not-found cases gracefully</li>
        <li>Consider SEO implications of your URL structure</li>
      </ul>
    `,
		date: "2024-01-05",
		author: "Next.js Team"
	}
};

interface PageProps {
	params: Promise<{
		slug: string;
	}>;
}

export default async function BlogPost({params}: PageProps) {
	const {slug} = await params;
	const post = blogPosts[slug as keyof typeof blogPosts];

	if (!post) {
		notFound();
	}

	return (
		<div className="max-w-4xl mx-auto">
			<div className="learning-card">
				<span className="concept-badge">Dynamic Routes + SSG</span>

				<div className="mb-6">
					<Link
						href="/blog"
						className="text-orange-600 hover:text-orange-700 font-medium mb-4 inline-block"
					>
						← Back to Blog
					</Link>
				</div>

				<h1 className="text-3xl font-bold mb-4">{post.title}</h1>

				<div className="flex items-center text-sm text-gray-500 mb-6">
					<span>By {post.author}</span>
					<span className="mx-2">•</span>
					<span>{post.date}</span>
				</div>

				<div
					className="prose max-w-none"
					dangerouslySetInnerHTML={{__html: post.content}}
				/>

				<div className="mt-8 p-4 bg-orange-50 rounded-lg border border-orange-200">
					<h3 className="font-semibold text-orange-800 mb-2">This Page Demonstrates:</h3>
					<ul className="text-orange-700 text-sm space-y-1">
						<li>• Dynamic routing with [slug] parameter</li>
						<li>• Static generation of dynamic routes</li>
						<li>• 404 handling with notFound()</li>
						<li>• TypeScript integration with route params</li>
					</ul>
				</div>
			</div>
		</div>
	);
}

// Generate static params for all blog posts
export async function generateStaticParams() {
	return Object.keys(blogPosts).map((slug) => ({
		slug,
	}));
}
