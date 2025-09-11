'use client';

import {useState} from 'react';

export default function ApiDemo() {
	const [response, setResponse] = useState<any>(null);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const makeApiCall = async (endpoint: string, method: string = 'GET', body?: Record<string, unknown>) => {
		setLoading(true);
		setError(null);
		setResponse(null);

		try {
			const options: RequestInit = {
				method,
				headers: {
					'Content-Type': 'application/json',
				},
			};

			if (body && method !== 'GET') {
				options.body = JSON.stringify(body);
			}

			const res = await fetch(endpoint, options);
			const data = await res.json();

			if (!res.ok) {
				throw new Error(data.error || 'API call failed');
			}

			setResponse(data);
		} catch (err) {
			setError(err instanceof Error ? err.message : 'An error occurred');
		} finally {
			setLoading(false);
		}
	};

	const testEndpoints = [
		{
			name: 'Hello World (GET)',
			endpoint: '/api/hello',
			method: 'GET',
			description: 'Simple GET request to hello endpoint'
		},
		{
			name: 'Hello World (POST)',
			endpoint: '/api/hello',
			method: 'POST',
			body: {message: 'Hello from client!'},
			description: 'POST request with JSON body'
		},
		{
			name: 'Get All Users',
			endpoint: '/api/users',
			method: 'GET',
			description: 'Fetch all users from the API'
		},
		{
			name: 'Get User by ID',
			endpoint: '/api/users/1',
			method: 'GET',
			description: 'Fetch a specific user by ID'
		},
		{
			name: 'Create New User',
			endpoint: '/api/users',
			method: 'POST',
			body: {
				name: 'Test User',
				email: 'test@example.com',
				role: 'Tester',
				department: 'QA'
			},
			description: 'Create a new user via POST request'
		},
		{
			name: 'Update User',
			endpoint: '/api/users/1',
			method: 'PUT',
			body: {
				name: 'John Doe Updated',
				role: 'Senior Developer'
			},
			description: 'Update an existing user via PUT request'
		}
	];

	return (
		<div className="max-w-6xl mx-auto">
			<div className="learning-card">
				<span className="concept-badge">API Routes</span>
				<h1 className="text-3xl font-bold mb-6">API Demo</h1>

				<div className="mb-8">
					<p className="text-lg text-gray-600 mb-4">
						This page demonstrates Next.js API routes. Click the buttons below to test different API endpoints
						and see how they work with various HTTP methods.
					</p>

					<div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
						<h3 className="font-semibold text-blue-800 mb-2">API Routes Benefits:</h3>
						<ul className="text-blue-700 text-sm space-y-1">
							<li>• 🚀 Built-in API endpoints in your Next.js app</li>
							<li>• 🔧 Full-stack development in one project</li>
							<li>• 📡 Support for all HTTP methods (GET, POST, PUT, DELETE)</li>
							<li>• 🛡️ Server-side execution for security</li>
							<li>• 🔄 Automatic request/response handling</li>
						</ul>
					</div>
				</div>

				<h2 className="text-2xl font-semibold mb-6">Test API Endpoints</h2>
				<div className="grid md:grid-cols-2 gap-6 mb-8">
					{testEndpoints.map((test, index) => (
						<div key={index} className="border border-gray-200 rounded-lg p-4">
							<h3 className="text-lg font-semibold mb-2">{test.name}</h3>
							<p className="text-gray-600 text-sm mb-3">{test.description}</p>
							<div className="code-example mb-3">
								{test.method} {test.endpoint}
							</div>
							<button
								onClick={() => makeApiCall(test.endpoint, test.method, test.body)}
								disabled={loading}
								className="w-full bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition-colors disabled:opacity-50"
							>
								{loading ? 'Loading...' : 'Test Endpoint'}
							</button>
						</div>
					))}
				</div>

				{/* Response Display */}
				{(response || error) && (
					<div className="mt-8">
						<h2 className="text-2xl font-semibold mb-4">API Response</h2>

						{error && (
							<div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
								<h3 className="font-semibold text-red-800 mb-2">Error:</h3>
								<p className="text-red-700">{error}</p>
							</div>
						)}

						{response && (
							<div className="bg-green-50 border border-green-200 rounded-lg p-4">
								<h3 className="font-semibold text-green-800 mb-2">Success Response:</h3>
								<div className="code-example">
									<pre>{JSON.stringify(response, null, 2) || 'null'}</pre>
								</div>
							</div>
						)}
					</div>
				)}

				<div className="mt-8 p-4 bg-orange-50 rounded-lg border border-orange-200">
					<h3 className="font-semibold text-orange-800 mb-2">API Routes Structure:</h3>
					<div className="text-orange-700 text-sm space-y-1">
						<p><strong>File Location:</strong> src/app/api/[route]/route.ts</p>
						<p><strong>HTTP Methods:</strong> GET, POST, PUT, DELETE, PATCH</p>
						<p><strong>Request Object:</strong> NextRequest with URL, headers, body</p>
						<p><strong>Response:</strong> NextResponse for JSON, text, or redirects</p>
						<p><strong>Dynamic Routes:</strong> /api/users/[id]/route.ts</p>
					</div>
				</div>

				<div className="mt-6 p-4 bg-purple-50 rounded-lg border border-purple-200">
					<h3 className="font-semibold text-purple-800 mb-2">Example API Route Code:</h3>
					<div className="code-example text-sm">
						<pre>{`// src/app/api/users/route.ts
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  return NextResponse.json({ users: [] });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  return NextResponse.json({ created: body });
}`}</pre>
					</div>
				</div>
			</div>
		</div>
	);
}
