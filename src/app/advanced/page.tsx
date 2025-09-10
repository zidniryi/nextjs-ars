import Link from 'next/link';

export default function AdvancedFeatures() {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="learning-card">
        <span className="concept-badge">Advanced Next.js Features</span>
        <h1 className="text-3xl font-bold mb-6">Advanced Features Overview</h1>
        
        <div className="mb-8">
          <p className="text-lg text-gray-600 mb-4">
            Explore advanced Next.js features including ISR, middleware, data fetching patterns,
            and deployment strategies. These features help you build production-ready applications.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {/* ISR */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                <span className="text-green-600 text-xl">🔄</span>
              </div>
              <h3 className="text-lg font-semibold">Incremental Static Regeneration</h3>
            </div>
            <p className="text-gray-600 text-sm mb-4">
              Update static content without rebuilding the entire site. Perfect for content that changes occasionally.
            </p>
            <div className="code-example text-xs mb-4">
              export const revalidate = 60
            </div>
            <Link 
              href="/news" 
              className="inline-block bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition-colors text-sm"
            >
              View ISR Demo
            </Link>
          </div>

          {/* Middleware */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                <span className="text-blue-600 text-xl">🛡️</span>
              </div>
              <h3 className="text-lg font-semibold">Middleware</h3>
            </div>
            <p className="text-gray-600 text-sm mb-4">
              Run code before a request is completed. Perfect for authentication, redirects, and request modification.
            </p>
            <div className="code-example text-xs mb-4">
              middleware.ts
            </div>
            <Link 
              href="/dashboard" 
              className="inline-block bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors text-sm"
            >
              View Middleware Demo
            </Link>
          </div>

          {/* Data Fetching */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                <span className="text-purple-600 text-xl">📊</span>
              </div>
              <h3 className="text-lg font-semibold">Advanced Data Fetching</h3>
            </div>
            <p className="text-gray-600 text-sm mb-4">
              SWR, React Query, and other data fetching patterns for optimal performance and user experience.
            </p>
            <div className="code-example text-xs mb-4">
              useSWR('/api/data', fetcher)
            </div>
            <Link 
              href="/data-fetching" 
              className="inline-block bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600 transition-colors text-sm"
            >
              View Data Fetching Demo
            </Link>
          </div>

          {/* API Routes */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mr-4">
                <span className="text-orange-600 text-xl">🔌</span>
              </div>
              <h3 className="text-lg font-semibold">Advanced API Routes</h3>
            </div>
            <p className="text-gray-600 text-sm mb-4">
              Full CRUD operations, error handling, pagination, and advanced HTTP methods.
            </p>
            <div className="code-example text-xs mb-4">
              GET, POST, PUT, DELETE, PATCH
            </div>
            <Link 
              href="/api-demo" 
              className="inline-block bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition-colors text-sm"
            >
              View API Demo
            </Link>
          </div>

          {/* Deployment */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mr-4">
                <span className="text-indigo-600 text-xl">🚀</span>
              </div>
              <h3 className="text-lg font-semibold">Deployment & Environment</h3>
            </div>
            <p className="text-gray-600 text-sm mb-4">
              Deploy to Vercel, Netlify, or AWS with proper environment configuration and CI/CD.
            </p>
            <div className="code-example text-xs mb-4">
              vercel --prod
            </div>
            <Link 
              href="/deployment" 
              className="inline-block bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-600 transition-colors text-sm"
            >
              View Deployment Guide
            </Link>
          </div>

          {/* Performance */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mr-4">
                <span className="text-red-600 text-xl">⚡</span>
              </div>
              <h3 className="text-lg font-semibold">Performance Optimization</h3>
            </div>
            <p className="text-gray-600 text-sm mb-4">
              Image optimization, code splitting, caching strategies, and Core Web Vitals.
            </p>
            <div className="code-example text-xs mb-4">
              next/image, dynamic imports
            </div>
            <Link 
              href="/products" 
              className="inline-block bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors text-sm"
            >
              View Performance Demo
            </Link>
          </div>
        </div>

        {/* Learning Path */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Advanced Learning Path</h2>
          
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-4 mt-1">
                  <span className="text-orange-600 font-bold text-sm">1</span>
                </div>
                <div>
                  <h3 className="font-semibold">Start with ISR</h3>
                  <p className="text-gray-600 text-sm">Learn how to update static content without full rebuilds</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-4 mt-1">
                  <span className="text-orange-600 font-bold text-sm">2</span>
                </div>
                <div>
                  <h3 className="font-semibold">Implement Middleware</h3>
                  <p className="text-gray-600 text-sm">Add authentication, redirects, and request processing</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-4 mt-1">
                  <span className="text-orange-600 font-bold text-sm">3</span>
                </div>
                <div>
                  <h3 className="font-semibold">Advanced Data Fetching</h3>
                  <p className="text-gray-600 text-sm">Use SWR and other libraries for optimal data management</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-4 mt-1">
                  <span className="text-orange-600 font-bold text-sm">4</span>
                </div>
                <div>
                  <h3 className="font-semibold">Build Robust APIs</h3>
                  <p className="text-gray-600 text-sm">Create full-featured API routes with proper error handling</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-4 mt-1">
                  <span className="text-orange-600 font-bold text-sm">5</span>
                </div>
                <div>
                  <h3 className="font-semibold">Deploy to Production</h3>
                  <p className="text-gray-600 text-sm">Set up CI/CD, environment variables, and monitoring</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Best Practices */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h3 className="font-semibold text-green-800 mb-3">Advanced Best Practices</h3>
            <ul className="text-green-700 text-sm space-y-2">
              <li>• Use ISR for content that changes occasionally</li>
              <li>• Implement middleware for cross-cutting concerns</li>
              <li>• Choose the right data fetching strategy</li>
              <li>• Build robust API routes with proper error handling</li>
              <li>• Optimize for Core Web Vitals</li>
              <li>• Set up proper monitoring and analytics</li>
              <li>• Use TypeScript for better developer experience</li>
            </ul>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="font-semibold text-blue-800 mb-3">Production Considerations</h3>
            <ul className="text-blue-700 text-sm space-y-2">
              <li>• Set up proper environment configuration</li>
              <li>• Implement comprehensive error handling</li>
              <li>• Use proper caching strategies</li>
              <li>• Monitor performance and errors</li>
              <li>• Implement security best practices</li>
              <li>• Set up automated testing</li>
              <li>• Plan for scalability from the start</li>
            </ul>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 p-4 bg-orange-50 rounded-lg border border-orange-200">
          <h3 className="font-semibold text-orange-800 mb-2">Quick Actions:</h3>
          <div className="flex flex-wrap gap-3">
            <Link 
              href="/login"
              className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition-colors text-sm"
            >
              Test Authentication
            </Link>
            <Link 
              href="/admin"
              className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors text-sm"
            >
              Test Admin Access
            </Link>
            <Link 
              href="/api/posts"
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors text-sm"
            >
              Test API Endpoints
            </Link>
            <Link 
              href="/news"
              className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition-colors text-sm"
            >
              Test ISR Pages
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

