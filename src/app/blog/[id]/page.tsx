import {notFound} from 'next/navigation';
import Link from 'next/link';

// Interface for JSONPlaceholder post data
interface Post {
	userId: number;
	id: number;
	title: string;
	body: string;
}

interface PageProps {
	params: Promise<{
		id: string;
	}>;
}

async function getBlogPost(id: string): Promise<Post | null> {
	try {
		const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
			next: {revalidate: 3600} // Cache for 1 hour
		});

		if (!response.ok) {
			return null;
		}

		const post = await response.json();
		return post;
	} catch (error) {
		console.error('Error fetching blog post:', error);
		return null;
	}
}

export default async function BlogPost({params}: PageProps) {
	const {id} = await params;
	const post = await getBlogPost(id);

	if (!post) {
		notFound();
	}

	// Format the body text by replacing \n with line breaks
	const formattedBody = post.body.replace(/\\n/g, '\n');

	return (
		<div className="max-w-4xl mx-auto">
			<div className="learning-card">
				<span className="concept-badge">Dynamic Routes + SSG + API Integration</span>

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
					<span>Post #{post.id}</span>
					<span className="mx-2">•</span>
					<span>By User {post.userId}</span>
					<span className="mx-2">•</span>
					<span>From JSONPlaceholder API</span>
				</div>

				<div className="prose max-w-none">
					<div className="whitespace-pre-line text-gray-700 leading-relaxed">
						{formattedBody}
					</div>
				</div>

				<div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
					<h3 className="font-semibold text-blue-800 mb-2">API Information:</h3>
					<p className="text-blue-700 text-sm mb-2">
						<strong>Data Source:</strong> JSONPlaceholder API (https://jsonplaceholder.typicode.com/posts/{id})
					</p>
					<p className="text-blue-700 text-sm">
						<strong>Post ID:</strong> {post.id} | <strong>User ID:</strong> {post.userId}
					</p>
				</div>

				<div className="mt-4 p-4 bg-orange-50 rounded-lg border border-orange-200">
					<h3 className="font-semibold text-orange-800 mb-2">This Page Demonstrates:</h3>
					<ul className="text-orange-700 text-sm space-y-1">
						<li>• Dynamic routing with [id] parameter</li>
						<li>• Static generation of dynamic routes (SSG)</li>
						<li>• 404 handling with notFound()</li>
						<li>• TypeScript integration with route params</li>
						<li>• Real API data from JSONPlaceholder</li>
					</ul>
				</div>
			</div>
		</div>
	);
}

// Generate static params for all blog posts
export async function generateStaticParams() {
	// Generate static params for posts 1-10 to start with
	return [
		{id: '1'},
		{id: '2'},
		{id: '3'},
		{id: '4'},
		{id: '5'},
		{id: '6'},
		{id: '7'},
		{id: '8'},
		{id: '9'},
		{id: '10'},
	];
}
