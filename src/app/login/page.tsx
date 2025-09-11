'use client';

import {useState, Suspense} from 'react';
import {useRouter, useSearchParams} from 'next/navigation';

function LoginForm() {
	const [formData, setFormData] = useState({
		email: '',
		password: '',
		role: 'user'
	});
	const [loading, setLoading] = useState(false);
	const router = useRouter();
	const searchParams = useSearchParams();
	const redirect = searchParams.get('redirect') || '/dashboard';

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setLoading(true);

		try {
			// Simulate login API call
			await new Promise(resolve => setTimeout(resolve, 1000));

			// Set authentication cookies
			document.cookie = `auth-token=mock-jwt-token-${Date.now()}; path=/; max-age=3600`;
			document.cookie = `user-role=${formData.role}; path=/; max-age=3600`;

			// Redirect to intended page
			router.push(redirect);
		} catch (error) {
			console.error('Login failed:', error);
		} finally {
			setLoading(false);
		}
	};

	const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value
		});
	};

	return (
		<div className="max-w-md mx-auto">
			<div className="learning-card">
				<span className="concept-badge">Authentication Demo</span>
				<h1 className="text-3xl font-bold mb-6 text-center">Login</h1>

				<div className="mb-6">
					<p className="text-gray-600 text-center">
						This is a demo login page. Use any credentials to test the middleware authentication.
					</p>
				</div>

				<form onSubmit={handleSubmit} className="space-y-4">
					<div>
						<label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
							Email
						</label>
						<input
							type="email"
							id="email"
							name="email"
							value={formData.email}
							onChange={handleInputChange}
							required
							className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
							placeholder="Enter your email"
						/>
					</div>

					<div>
						<label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
							Password
						</label>
						<input
							type="password"
							id="password"
							name="password"
							value={formData.password}
							onChange={handleInputChange}
							required
							className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
							placeholder="Enter your password"
						/>
					</div>

					<div>
						<label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">
							Role (for testing)
						</label>
						<select
							id="role"
							name="role"
							value={formData.role}
							onChange={handleInputChange}
							className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
						>
							<option value="user">User</option>
							<option value="admin">Admin</option>
						</select>
					</div>

					<button
						type="submit"
						disabled={loading}
						className="w-full bg-orange-500 text-white py-2 px-4 rounded-md hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-500 disabled:opacity-50 disabled:cursor-not-allowed"
					>
						{loading ? 'Logging in...' : 'Login'}
					</button>
				</form>

				<div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
					<h3 className="font-semibold text-blue-800 mb-2">Demo Credentials:</h3>
					<div className="text-blue-700 text-sm space-y-1">
						<p><strong>User Role:</strong> Access to /dashboard</p>
						<p><strong>Admin Role:</strong> Access to /dashboard and /admin</p>
						<p><strong>Email/Password:</strong> Any values work for demo</p>
					</div>
				</div>

				<div className="mt-4 p-4 bg-green-50 rounded-lg border border-green-200">
					<h3 className="font-semibold text-green-800 mb-2">Testing Steps:</h3>
					<div className="text-green-700 text-sm space-y-1">
						<p>1. Login with &quot;user&quot; role → access /dashboard</p>
						<p>2. Login with &quot;admin&quot; role → access /admin</p>
						<p>3. Try accessing /admin with user role → redirected</p>
						<p>4. Clear cookies → try accessing protected routes</p>
					</div>
				</div>
			</div>
		</div>
	);
}

export default function Login() {
	return (
		<Suspense fallback={<div>Loading...</div>}>
			<LoginForm />
		</Suspense>
	);
}
