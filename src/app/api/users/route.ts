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

// GET /api/users - Fetch all users
export async function GET(request: NextRequest) {
	try {
		const {searchParams} = new URL(request.url);
		const department = searchParams.get('department');
		const role = searchParams.get('role');

		let filteredUsers = users;

		// Filter by department if provided
		if (department) {
			filteredUsers = filteredUsers.filter(user =>
				user.department.toLowerCase() === department.toLowerCase()
			);
		}

		// Filter by role if provided
		if (role) {
			filteredUsers = filteredUsers.filter(user =>
				user.role.toLowerCase() === role.toLowerCase()
			);
		}

		return NextResponse.json({
			success: true,
			data: filteredUsers,
			count: filteredUsers.length,
			timestamp: new Date().toISOString()
		});
	} catch (error) {
		return NextResponse.json(
			{
				success: false,
				error: 'Failed to fetch users',
				message: error instanceof Error ? error.message : 'Unknown error'
			},
			{status: 500}
		);
	}
}

// POST /api/users - Create a new user
export async function POST(request: NextRequest) {
	try {
		const body = await request.json();

		// Basic validation
		if (!body.name || !body.email || !body.role || !body.department) {
			return NextResponse.json(
				{
					success: false,
					error: 'Missing required fields',
					required: ['name', 'email', 'role', 'department']
				},
				{status: 400}
			);
		}

		// Check if email already exists
		const existingUser = users.find(user => user.email === body.email);
		if (existingUser) {
			return NextResponse.json(
				{
					success: false,
					error: 'User with this email already exists'
				},
				{status: 409}
			);
		}

		// Create new user
		const newUser = {
			id: Math.max(...users.map(u => u.id)) + 1,
			name: body.name,
			email: body.email,
			role: body.role,
			department: body.department,
			joinDate: new Date().toISOString().split('T')[0],
			lastActive: new Date().toISOString(),
			avatar: body.avatar || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face"
		};

		// In a real app, you would save to database here
		users.push(newUser);

		return NextResponse.json({
			success: true,
			data: newUser,
			message: 'User created successfully'
		}, {status: 201});

	} catch (error) {
		return NextResponse.json(
			{
				success: false,
				error: 'Failed to create user',
				message: error instanceof Error ? error.message : 'Unknown error'
			},
			{status: 500}
		);
	}
}
