import {NextRequest, NextResponse} from 'next/server';

// Mock posts data - in a real app, this would come from a database
const posts = [
	{
		id: 1,
		title: "Understanding Next.js API Routes",
		content: "API routes in Next.js provide a powerful way to build backend functionality directly in your application.",
		author: "Next.js Team",
		publishedAt: "2024-01-15T10:00:00Z",
		tags: ["nextjs", "api", "backend"],
		views: 1250,
		likes: 45
	},
	{
		id: 2,
		title: "Advanced Data Fetching Patterns",
		content: "Learn about different data fetching strategies including SWR, React Query, and server-side rendering.",
		author: "React Team",
		publishedAt: "2024-01-12T14:30:00Z",
		tags: ["react", "data-fetching", "swr"],
		views: 980,
		likes: 32
	},
	{
		id: 3,
		title: "Deploying Next.js to Production",
		content: "A comprehensive guide to deploying Next.js applications with best practices and optimization tips.",
		author: "Vercel Team",
		publishedAt: "2024-01-10T09:15:00Z",
		tags: ["deployment", "vercel", "production"],
		views: 2100,
		likes: 78
	}
];

interface RouteParams {
	params: Promise<{
		id: string;
	}>;
}

// GET /api/posts/[id] - Fetch a specific post
export async function GET(request: NextRequest, {params}: RouteParams) {
	try {
		const {id} = await params;
		const postId = parseInt(id);

		if (isNaN(postId)) {
			return NextResponse.json(
				{
					success: false,
					error: 'Invalid post ID. Must be a number.'
				},
				{status: 400}
			);
		}

		const post = posts.find(p => p.id === postId);

		if (!post) {
			return NextResponse.json(
				{
					success: false,
					error: 'Post not found'
				},
				{status: 404}
			);
		}

		// Increment view count
		const postIndex = posts.findIndex(p => p.id === postId);
		if (postIndex !== -1) {
			posts[postIndex].views += 1;
		}

		return NextResponse.json({
			success: true,
			data: {...post, views: post.views + 1},
			timestamp: new Date().toISOString()
		});

	} catch (error) {
		return NextResponse.json(
			{
				success: false,
				error: 'Failed to fetch post',
				message: error instanceof Error ? error.message : 'Unknown error'
			},
			{status: 500}
		);
	}
}

// PUT /api/posts/[id] - Update a specific post
export async function PUT(request: NextRequest, {params}: RouteParams) {
	try {
		const {id} = await params;
		const postId = parseInt(id);

		if (isNaN(postId)) {
			return NextResponse.json(
				{
					success: false,
					error: 'Invalid post ID. Must be a number.'
				},
				{status: 400}
			);
		}

		const postIndex = posts.findIndex(p => p.id === postId);

		if (postIndex === -1) {
			return NextResponse.json(
				{
					success: false,
					error: 'Post not found'
				},
				{status: 404}
			);
		}

		const body = await request.json();
		const currentPost = posts[postIndex];

		// Update post with new data
		const updatedPost = {
			...currentPost,
			...body,
			id: postId, // Ensure ID cannot be changed
			publishedAt: currentPost.publishedAt // Keep original publish date
		};

		posts[postIndex] = updatedPost;

		return NextResponse.json({
			success: true,
			data: updatedPost,
			message: 'Post updated successfully'
		});

	} catch (error) {
		return NextResponse.json(
			{
				success: false,
				error: 'Failed to update post',
				message: error instanceof Error ? error.message : 'Unknown error'
			},
			{status: 500}
		);
	}
}

// DELETE /api/posts/[id] - Delete a specific post
export async function DELETE(request: NextRequest, {params}: RouteParams) {
	try {
		const {id} = await params;
		const postId = parseInt(id);

		if (isNaN(postId)) {
			return NextResponse.json(
				{
					success: false,
					error: 'Invalid post ID. Must be a number.'
				},
				{status: 400}
			);
		}

		const postIndex = posts.findIndex(p => p.id === postId);

		if (postIndex === -1) {
			return NextResponse.json(
				{
					success: false,
					error: 'Post not found'
				},
				{status: 404}
			);
		}

		const deletedPost = posts[postIndex];
		posts.splice(postIndex, 1);

		return NextResponse.json({
			success: true,
			data: deletedPost,
			message: 'Post deleted successfully'
		});

	} catch (error) {
		return NextResponse.json(
			{
				success: false,
				error: 'Failed to delete post',
				message: error instanceof Error ? error.message : 'Unknown error'
			},
			{status: 500}
		);
	}
}
