import {NextRequest, NextResponse} from 'next/server';

// Mock user data - in a real app, this would come from a database
const users = [
	{
		id: 1,
		name: "John Doe",
		email: "john@example.com",
		role: "Developer",
		department: "Engineering",
		joinDate: "2023-01-15",
		lastActive: new Date().toISOString(),
		avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face"
	},
	{
		id: 2,
		name: "Jane Smith",
		email: "jane@example.com",
		role: "Designer",
		department: "Design",
		joinDate: "2022-08-20",
		lastActive: new Date(Date.now() - 3600000).toISOString(),
		avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face"
	},
	{
		id: 3,
		name: "Mike Johnson",
		email: "mike@example.com",
		role: "Product Manager",
		department: "Product",
		joinDate: "2021-03-10",
		lastActive: new Date(Date.now() - 7200000).toISOString(),
		avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face"
	},
	{
		id: 4,
		name: "Sarah Wilson",
		email: "sarah@example.com",
		role: "Marketing Manager",
		department: "Marketing",
		joinDate: "2022-11-05",
		lastActive: new Date(Date.now() - 1800000).toISOString(),
		avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face"
	}
];

interface RouteParams {
	params: Promise<{
		id: string;
	}>;
}

// GET /api/users/[id] - Fetch a specific user
export async function GET(request: NextRequest, {params}: RouteParams) {
	try {
		const {id} = await params;
		const userId = parseInt(id);

		if (isNaN(userId)) {
			return NextResponse.json(
				{
					success: false,
					error: 'Invalid user ID. Must be a number.'
				},
				{status: 400}
			);
		}

		const user = users.find(u => u.id === userId);

		if (!user) {
			return NextResponse.json(
				{
					success: false,
					error: 'User not found'
				},
				{status: 404}
			);
		}

		return NextResponse.json({
			success: true,
			data: user,
			timestamp: new Date().toISOString()
		});

	} catch (error) {
		return NextResponse.json(
			{
				success: false,
				error: 'Failed to fetch user',
				message: error instanceof Error ? error.message : 'Unknown error'
			},
			{status: 500}
		);
	}
}

// PUT /api/users/[id] - Update a specific user
export async function PUT(request: NextRequest, {params}: RouteParams) {
	try {
		const {id} = await params;
		const userId = parseInt(id);

		if (isNaN(userId)) {
			return NextResponse.json(
				{
					success: false,
					error: 'Invalid user ID. Must be a number.'
				},
				{status: 400}
			);
		}

		const userIndex = users.findIndex(u => u.id === userId);

		if (userIndex === -1) {
			return NextResponse.json(
				{
					success: false,
					error: 'User not found'
				},
				{status: 404}
			);
		}

		const body = await request.json();
		const currentUser = users[userIndex];

		// Update user with new data
		const updatedUser = {
			...currentUser,
			...body,
			id: userId, // Ensure ID cannot be changed
			lastActive: new Date().toISOString()
		};

		// In a real app, you would update the database here
		users[userIndex] = updatedUser;

		return NextResponse.json({
			success: true,
			data: updatedUser,
			message: 'User updated successfully'
		});

	} catch (error) {
		return NextResponse.json(
			{
				success: false,
				error: 'Failed to update user',
				message: error instanceof Error ? error.message : 'Unknown error'
			},
			{status: 500}
		);
	}
}

// DELETE /api/users/[id] - Delete a specific user
export async function DELETE(request: NextRequest, {params}: RouteParams) {
	try {
		const {id} = await params;
		const userId = parseInt(id);

		if (isNaN(userId)) {
			return NextResponse.json(
				{
					success: false,
					error: 'Invalid user ID. Must be a number.'
				},
				{status: 400}
			);
		}

		const userIndex = users.findIndex(u => u.id === userId);

		if (userIndex === -1) {
			return NextResponse.json(
				{
					success: false,
					error: 'User not found'
				},
				{status: 404}
			);
		}

		const deletedUser = users[userIndex];

		// In a real app, you would delete from database here
		users.splice(userIndex, 1);

		return NextResponse.json({
			success: true,
			data: deletedUser,
			message: 'User deleted successfully'
		});

	} catch (error) {
		return NextResponse.json(
			{
				success: false,
				error: 'Failed to delete user',
				message: error instanceof Error ? error.message : 'Unknown error'
			},
			{status: 500}
		);
	}
}
