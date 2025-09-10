import {notFound} from 'next/navigation';
import Link from 'next/link';

// Mock API function - simulates fetching user data from a database
async function getUser(id: string) {
	// Simulate API delay
	await new Promise(resolve => setTimeout(resolve, 100));

	const users = {
		"1": {
			id: 1,
			name: "John Doe",
			email: "john@example.com",
			role: "Developer",
			department: "Engineering",
			joinDate: "2023-01-15",
			lastActive: new Date().toISOString(),
			avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
			bio: "Full-stack developer with 5+ years of experience in React, Node.js, and cloud technologies. Passionate about building scalable web applications.",
			skills: ["React", "Node.js", "TypeScript", "AWS", "Docker"],
			projects: [
				{name: "E-commerce Platform", status: "Completed", year: 2023},
				{name: "Mobile App Backend", status: "In Progress", year: 2024},
				{name: "Analytics Dashboard", status: "Completed", year: 2023}
			]
		},
		"2": {
			id: 2,
			name: "Jane Smith",
			email: "jane@example.com",
			role: "Designer",
			department: "Design",
			joinDate: "2022-08-20",
			lastActive: new Date(Date.now() - 3600000).toISOString(),
			avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face",
			bio: "UI/UX designer with a focus on creating intuitive and beautiful user experiences. Specializes in design systems and user research.",
			skills: ["Figma", "Sketch", "Adobe Creative Suite", "User Research", "Prototyping"],
			projects: [
				{name: "Design System", status: "Completed", year: 2023},
				{name: "Mobile App UI", status: "In Progress", year: 2024},
				{name: "Website Redesign", status: "Completed", year: 2022}
			]
		},
		"3": {
			id: 3,
			name: "Mike Johnson",
			email: "mike@example.com",
			role: "Product Manager",
			department: "Product",
			joinDate: "2021-03-10",
			lastActive: new Date(Date.now() - 7200000).toISOString(),
			avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
			bio: "Product manager with expertise in agile methodologies and data-driven decision making. Leads cross-functional teams to deliver exceptional products.",
			skills: ["Product Strategy", "Agile", "Data Analysis", "Stakeholder Management", "User Stories"],
			projects: [
				{name: "Feature Launch", status: "Completed", year: 2023},
				{name: "Market Research", status: "In Progress", year: 2024},
				{name: "Product Roadmap", status: "Completed", year: 2023}
			]
		},
		"4": {
			id: 4,
			name: "Sarah Wilson",
			email: "sarah@example.com",
			role: "Marketing Manager",
			department: "Marketing",
			joinDate: "2022-11-05",
			lastActive: new Date(Date.now() - 1800000).toISOString(),
			avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face",
			bio: "Marketing manager specializing in digital marketing, content strategy, and brand development. Experienced in driving growth through data-driven campaigns.",
			skills: ["Digital Marketing", "Content Strategy", "SEO", "Analytics", "Brand Management"],
			projects: [
				{name: "Brand Campaign", status: "Completed", year: 2023},
				{name: "SEO Optimization", status: "In Progress", year: 2024},
				{name: "Content Strategy", status: "Completed", year: 2023}
			]
		}
	};

	return users[id as keyof typeof users] || null;
}

interface PageProps {
	params: Promise<{
		id: string;
	}>;
}

export default async function UserProfile({params}: PageProps) {
	const {id} = await params;
	const user = await getUser(id);
	const currentTime = new Date().toLocaleString();

	if (!user) {
		notFound();
	}

	return (
		<div className="max-w-4xl mx-auto">
			<div className="learning-card">
				<span className="concept-badge">Dynamic Routes + SSR</span>

				<div className="mb-6">
					<Link
						href="/users"
						className="text-orange-600 hover:text-orange-700 font-medium mb-4 inline-block"
					>
						← Back to Users
					</Link>
				</div>

				<div className="flex items-start space-x-6 mb-8">
					<img
						src={user.avatar}
						alt={user.name}
						className="w-24 h-24 rounded-full"
					/>
					<div className="flex-1">
						<h1 className="text-3xl font-bold text-gray-900 mb-2">{user.name}</h1>
						<p className="text-xl text-gray-600 mb-2">{user.role}</p>
						<p className="text-gray-500 mb-4">{user.department}</p>
						<div className="flex items-center text-sm text-gray-500">
							<span>Joined: {new Date(user.joinDate).toLocaleDateString()}</span>
							<span className="mx-2">•</span>
							<span>Last Active: {new Date(user.lastActive).toLocaleString()}</span>
						</div>
					</div>
				</div>

				<div className="grid md:grid-cols-2 gap-8">
					<div>
						<h2 className="text-xl font-semibold mb-4">About</h2>
						<p className="text-gray-700 mb-6">{user.bio}</p>

						<h2 className="text-xl font-semibold mb-4">Skills</h2>
						<div className="flex flex-wrap gap-2">
							{user.skills.map((skill) => (
								<span
									key={skill}
									className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm"
								>
									{skill}
								</span>
							))}
						</div>
					</div>

					<div>
						<h2 className="text-xl font-semibold mb-4">Recent Projects</h2>
						<div className="space-y-3">
							{user.projects.map((project, index) => (
								<div key={index} className="border border-gray-200 rounded-lg p-4">
									<div className="flex justify-between items-start mb-2">
										<h3 className="font-medium text-gray-900">{project.name}</h3>
										<span className={`px-2 py-1 rounded text-xs ${project.status === 'Completed'
											? 'bg-green-100 text-green-800'
											: 'bg-yellow-100 text-yellow-800'
											}`}>
											{project.status}
										</span>
									</div>
									<p className="text-sm text-gray-600">{project.year}</p>
								</div>
							))}
						</div>
					</div>
				</div>

				<div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
					<h3 className="font-semibold text-blue-800 mb-2">Contact Information</h3>
					<p className="text-blue-700">
						<strong>Email:</strong> {user.email}
					</p>
				</div>

				<div className="mt-4 p-4 bg-orange-50 rounded-lg border border-orange-200">
					<p className="text-orange-800 text-sm">
						<strong>Page rendered at:</strong> {currentTime}
					</p>
					<p className="text-orange-700 text-sm mt-1">
						This profile page is server-side rendered, ensuring the latest user data is always displayed.
					</p>
				</div>
			</div>
		</div>
	);
}
