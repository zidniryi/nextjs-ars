import Link from 'next/link';

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to Next.js Learning Project
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          A comprehensive demonstration of Next.js concepts including SSR, SSG, routing, and API routes
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Server-Side Rendering (SSR) */}
        <div className="learning-card">
          <span className="concept-badge">Server-Side Rendering</span>
          <h2 className="text-2xl font-semibold mb-3">SSR Pages</h2>
          <p className="text-gray-600 mb-4">
            Pages that are rendered on the server for each request. Perfect for dynamic content that changes frequently.
          </p>
          <div className="code-example mb-4">
            <pre><code>{`getServerSideProps()`}</code></pre>
          </div>
          <Link
            href="/users"
            className="inline-block bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition-colors"
          >
            View SSR Example
          </Link>
        </div>

        {/* Static Site Generation (SSG) */}
        <div className="learning-card">
          <span className="concept-badge">Static Site Generation</span>
          <h2 className="text-2xl font-semibold mb-3">SSG Pages</h2>
          <p className="text-gray-600 mb-4">
            Pages that are pre-rendered at build time. Excellent for content that doesn&apos;t change often.
          </p>
          <div className="code-example mb-4">
            <pre><code>{`getStaticProps()`}</code></pre>
          </div>
          <Link
            href="/blog"
            className="inline-block bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition-colors"
          >
            View SSG Example
          </Link>
        </div>

        {/* Dynamic Routing */}
        <div className="learning-card">
          <span className="concept-badge">Dynamic Routing</span>
          <h2 className="text-2xl font-semibold mb-3">Dynamic Routes</h2>
          <p className="text-gray-600 mb-4">
            Routes that can handle dynamic parameters using square brackets in file names.
          </p>
          <div className="code-example mb-4">
            <pre><code>{`[id].tsx, [...slug].tsx`}</code></pre>
          </div>
          <Link
            href="/products"
            className="inline-block bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition-colors"
          >
            View Dynamic Routes
          </Link>
        </div>

        {/* API Routes */}
        <div className="learning-card">
          <span className="concept-badge">API Routes</span>
          <h2 className="text-2xl font-semibold mb-3">API Routes</h2>
          <p className="text-gray-600 mb-4">
            Server-side API endpoints built into Next.js. Perfect for handling form submissions, database operations, and more.
          </p>
          <div className="code-example mb-4">
            <pre><code>{`/api/route.ts`}</code></pre>
          </div>
          <Link
            href="/api-demo"
            className="inline-block bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition-colors"
          >
            View API Demo
          </Link>
        </div>

        {/* ISR */}
        <div className="learning-card">
          <span className="concept-badge">Incremental Static Regeneration</span>
          <h2 className="text-2xl font-semibold mb-3">ISR Pages</h2>
          <p className="text-gray-600 mb-4">
            Static pages that can be updated incrementally without rebuilding the entire site. Best of both worlds!
          </p>
          <div className="code-example mb-4">
            <pre><code>{`export const revalidate = 60`}</code></pre>
          </div>
          <Link
            href="/news"
            className="inline-block bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition-colors"
          >
            View ISR Example
          </Link>
        </div>

        {/* Middleware */}
        <div className="learning-card">
          <span className="concept-badge">Middleware</span>
          <h2 className="text-2xl font-semibold mb-3">Middleware</h2>
          <p className="text-gray-600 mb-4">
            Run code before a request is completed. Perfect for authentication, redirects, and request modification.
          </p>
          <div className="code-example mb-4">
            <pre><code>{`middleware.ts`}</code></pre>
          </div>
          <Link
            href="/dashboard"
            className="inline-block bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition-colors"
          >
            View Middleware Demo
          </Link>
        </div>
      </div>

      <div className="mt-12 p-6 bg-blue-50 rounded-lg border-l-4 border-blue-500">
        <h3 className="text-lg font-semibold text-blue-900 mb-2">Learning Objectives</h3>
        <ul className="text-blue-800 space-y-1">
          <li>• Understand the difference between SSR, SSG, and ISR</li>
          <li>• Learn Next.js file-based routing system</li>
          <li>• Implement dynamic routes with parameters</li>
          <li>• Create API routes for backend functionality</li>
          <li>• Use middleware for authentication and routing</li>
          <li>• Implement advanced data fetching patterns</li>
          <li>• Deploy applications to production</li>
          <li>• Explore Next.js built-in optimizations</li>
        </ul>
      </div>
    </div>
  );
}