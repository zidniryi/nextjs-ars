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

// GET /api/posts - Fetch all posts with filtering and pagination
export async function GET(request: NextRequest) {
	try {
		const {searchParams} = new URL(request.url);
		const page = parseInt(searchParams.get('page') || '1');
		const limit = parseInt(searchParams.get('limit') || '10');
		const tag = searchParams.get('tag');
		const author = searchParams.get('author');
		const sortBy = searchParams.get('sortBy') || 'publishedAt';
		const order = searchParams.get('order') || 'desc';

		let filteredPosts = [...posts];

		// Filter by tag
		if (tag) {
			filteredPosts = filteredPosts.filter(post =>
				post.tags.includes(tag.toLowerCase())
			);
		}

		// Filter by author
		if (author) {
			filteredPosts = filteredPosts.filter(post =>
				post.author.toLowerCase().includes(author.toLowerCase())
			);
		}

		// Sort posts
		filteredPosts.sort((a, b) => {
			const aValue = a[sortBy as keyof typeof a];
			const bValue = b[sortBy as keyof typeof b];

			if (order === 'asc') {
				return aValue > bValue ? 1 : -1;
			} else {
				return aValue < bValue ? 1 : -1;
			}
		});

		// Pagination
		const startIndex = (page - 1) * limit;
		const endIndex = startIndex + limit;
		const paginatedPosts = filteredPosts.slice(startIndex, endIndex);

		return NextResponse.json({
			success: true,
			data: paginatedPosts,
			pagination: {
				page,
				limit,
				total: filteredPosts.length,
				totalPages: Math.ceil(filteredPosts.length / limit),
				hasNext: endIndex < filteredPosts.length,
				hasPrev: page > 1
			},
			filters: {
				tag,
				author,
				sortBy,
				order
			},
			timestamp: new Date().toISOString()
		});
	} catch (error) {
		return NextResponse.json(
			{
				success: false,
				error: 'Failed to fetch posts',
				message: error instanceof Error ? error.message : 'Unknown error'
			},
			{status: 500}
		);
	}
}

// POST /api/posts - Create a new post
export async function POST(request: NextRequest) {
	try {
		const body = await request.json();

		// Validation
		if (!body.title || !body.content || !body.author) {
			return NextResponse.json(
				{
					success: false,
					error: 'Missing required fields',
					required: ['title', 'content', 'author']
				},
				{status: 400}
			);
		}

		// Create new post
		const newPost = {
			id: Math.max(...posts.map(p => p.id)) + 1,
			title: body.title,
			content: body.content,
			author: body.author,
			publishedAt: new Date().toISOString(),
			tags: body.tags || [],
			views: 0,
			likes: 0
		};

		posts.push(newPost);

		return NextResponse.json({
			success: true,
			data: newPost,
			message: 'Post created successfully'
		}, {status: 201});

	} catch (error) {
		return NextResponse.json(
			{
				success: false,
				error: 'Failed to create post',
				message: error instanceof Error ? error.message : 'Unknown error'
			},
			{status: 500}
		);
	}
}

// PATCH /api/posts - Bulk update posts
export async function PATCH(request: NextRequest) {
	try {
		const body = await request.json();

		if (!body.ids || !Array.isArray(body.ids)) {
			return NextResponse.json(
				{
					success: false,
					error: 'Invalid request. Expected array of post IDs'
				},
				{status: 400}
			);
		}

		const updatedPosts = [];

		for (const id of body.ids) {
			const postIndex = posts.findIndex(p => p.id === id);
			if (postIndex !== -1) {
				posts[postIndex] = {...posts[postIndex], ...body.updates};
				updatedPosts.push(posts[postIndex]);
			}
		}

		return NextResponse.json({
			success: true,
			data: updatedPosts,
			message: `Updated ${updatedPosts.length} posts`
		});

	} catch (error) {
		return NextResponse.json(
			{
				success: false,
				error: 'Failed to update posts',
				message: error instanceof Error ? error.message : 'Unknown error'
			},
			{status: 500}
		);
	}
}
