export default function About() {
	return (
		<div className="max-w-4xl mx-auto">
			<div className="learning-card">
				<span className="concept-badge">File-based Routing</span>
				<h1 className="text-3xl font-bold mb-6">About Page</h1>

				<div className="prose max-w-none">
					<p className="text-lg text-gray-600 mb-6">
						This page demonstrates Next.js file-based routing. The file structure automatically creates the route:
					</p>

					<div className="code-example mb-6">
						src/app/about/page.tsx → /about
					</div>

					<h2 className="text-2xl font-semibold mb-4">Key Concepts:</h2>
					<ul className="space-y-3 text-gray-700">
						<li className="flex items-start">
							<span className="text-orange-500 mr-2">•</span>
							<div>
								<strong>File-based routing:</strong> Each file in the app directory becomes a route
							</div>
						</li>
						<li className="flex items-start">
							<span className="text-orange-500 mr-2">•</span>
							<div>
								<strong>Automatic routing:</strong> No need to configure routes manually
							</div>
						</li>
						<li className="flex items-start">
							<span className="text-orange-500 mr-2">•</span>
							<div>
								<strong>Nested routes:</strong> Folders create nested URL structures
							</div>
						</li>
						<li className="flex items-start">
							<span className="text-orange-500 mr-2">•</span>
							<div>
								<strong>Layout inheritance:</strong> Layouts are automatically applied to child routes
							</div>
						</li>
					</ul>

					<div className="mt-8 p-4 bg-orange-50 rounded-lg border border-orange-200">
						<h3 className="font-semibold text-orange-800 mb-2">Route Structure Examples:</h3>
						<div className="text-sm text-orange-700 space-y-1">
							<div>📁 app/ → / (home page)</div>
							<div>📁 app/about/ → /about</div>
							<div>📁 app/blog/ → /blog</div>
							<div>📁 app/users/[id]/ → /users/123</div>
							<div>📁 app/products/[...slug]/ → /products/electronics/phones</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
