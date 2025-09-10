'use client';

import {useState, useEffect} from 'react';
import useSWR from 'swr';

// Custom hook for data fetching
const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function DataFetchingDemo() {
  const [manualData, setManualData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // SWR for automatic data fetching with caching and revalidation
  const {data: swrData, error: swrError, isLoading: swrLoading} = useSWR('/api/posts', fetcher, {
    refreshInterval: 30000, // Refresh every 30 seconds
    revalidateOnFocus: true,
    revalidateOnReconnect: true
  });

  // Manual data fetching with useEffect
  const fetchDataManually = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/users');
      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }
      const data = await response.json();
      setManualData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  // Fetch data on component mount
  useEffect(() => {
    fetchDataManually();
  }, []);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="learning-card">
        <span className="concept-badge">Data Fetching Methods</span>
        <h1 className="text-3xl font-bold mb-6">Data Fetching Demo</h1>

        <div className="mb-8">
          <p className="text-lg text-gray-600 mb-4">
            This page demonstrates different data fetching methods in Next.js and React.
            Compare the approaches and see how they handle loading states, errors, and caching.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* SWR Data Fetching */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm mr-2">SWR</span>
              Automatic Data Fetching
            </h2>

            <div className="mb-4">
              <p className="text-gray-600 text-sm mb-2">
                SWR provides automatic caching, revalidation, and error handling.
              </p>
              <div className="code-example text-xs">
                <pre><code>{`useSWR('/api/posts', fetcher, { refreshInterval: 30000 })`}</code></pre>
              </div>
            </div>

            {swrLoading && (
              <div className="animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
              </div>
            )}

            {swrError && (
              <div className="bg-red-50 border border-red-200 rounded p-3">
                <p className="text-red-700 text-sm">Error: {swrError.message}</p>
              </div>
            )}

            {swrData && (
              <div className="space-y-3">
                <div className="bg-green-50 border border-green-200 rounded p-3">
                  <p className="text-green-700 text-sm">
                    ✅ Data loaded successfully! ({swrData.data?.length || 0} posts)
                  </p>
                </div>
                <div className="text-xs text-gray-500">
                  <p>Last updated: {new Date().toLocaleTimeString()}</p>
                  <p>Auto-refresh: Every 30 seconds</p>
                </div>
              </div>
            )}
          </div>

          {/* Manual Data Fetching */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded text-sm mr-2">Manual</span>
              useEffect + fetch
            </h2>

            <div className="mb-4">
              <p className="text-gray-600 text-sm mb-2">
                Traditional approach with manual state management.
              </p>
              <div className="code-example text-xs">
                <pre><code>{`useEffect(() => { fetchData() }, [])`}</code></pre>
              </div>
            </div>

            <button
              onClick={fetchDataManually}
              disabled={loading}
              className="w-full bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition-colors disabled:opacity-50 mb-4"
            >
              {loading ? 'Loading...' : 'Fetch Data'}
            </button>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded p-3 mb-4">
                <p className="text-red-700 text-sm">Error: {error}</p>
              </div>
            )}

            {manualData && (
              <div className="bg-green-50 border border-green-200 rounded p-3">
                <p className="text-green-700 text-sm">
                  ✅ Data loaded successfully! ({manualData.data?.length || 0} users)
                </p>
                <div className="text-xs text-gray-500 mt-1">
                  Last updated: {new Date().toLocaleTimeString()}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Comparison Table */}
        <div className="mt-8">
          <h2 className="text-2xl font-semibold mb-6">Data Fetching Methods Comparison</h2>
          <div className="overflow-x-auto">
            <table className="w-full border border-gray-200 rounded-lg">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Method</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Caching</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Revalidation</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Error Handling</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Use Case</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="px-4 py-3 text-sm font-medium">SWR</td>
                  <td className="px-4 py-3 text-sm text-gray-600">✅ Automatic</td>
                  <td className="px-4 py-3 text-sm text-gray-600">✅ Smart</td>
                  <td className="px-4 py-3 text-sm text-gray-600">✅ Built-in</td>
                  <td className="px-4 py-3 text-sm text-gray-600">Client-side data</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-sm font-medium">useEffect + fetch</td>
                  <td className="px-4 py-3 text-sm text-gray-600">❌ Manual</td>
                  <td className="px-4 py-3 text-sm text-gray-600">❌ Manual</td>
                  <td className="px-4 py-3 text-sm text-gray-600">❌ Manual</td>
                  <td className="px-4 py-3 text-sm text-gray-600">Simple cases</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-sm font-medium">getServerSideProps</td>
                  <td className="px-4 py-3 text-sm text-gray-600">❌ No caching</td>
                  <td className="px-4 py-3 text-sm text-gray-600">❌ Every request</td>
                  <td className="px-4 py-3 text-sm text-gray-600">✅ Server-side</td>
                  <td className="px-4 py-3 text-sm text-gray-600">SSR pages</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-sm font-medium">getStaticProps</td>
                  <td className="px-4 py-3 text-sm text-gray-600">✅ Build time</td>
                  <td className="px-4 py-3 text-sm text-gray-600">❌ Manual rebuild</td>
                  <td className="px-4 py-3 text-sm text-gray-600">✅ Build time</td>
                  <td className="px-4 py-3 text-sm text-gray-600">Static content</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-sm font-medium">ISR (revalidate)</td>
                  <td className="px-4 py-3 text-sm text-gray-600">✅ Static + dynamic</td>
                  <td className="px-4 py-3 text-sm text-gray-600">✅ Automatic</td>
                  <td className="px-4 py-3 text-sm text-gray-600">✅ Fallback</td>
                  <td className="px-4 py-3 text-sm text-gray-600">Hybrid content</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Best Practices */}
        <div className="mt-8 grid md:grid-cols-2 gap-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="font-semibold text-blue-800 mb-3">When to Use Each Method</h3>
            <ul className="text-blue-700 text-sm space-y-2">
              <li><strong>SWR:</strong> Client-side data that changes frequently</li>
              <li><strong>useEffect + fetch:</strong> Simple one-time data fetching</li>
              <li><strong>getServerSideProps:</strong> SEO-critical, user-specific data</li>
              <li><strong>getStaticProps:</strong> Content that rarely changes</li>
              <li><strong>ISR:</strong> Content that changes occasionally</li>
            </ul>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h3 className="font-semibold text-green-800 mb-3">Performance Tips</h3>
            <ul className="text-green-700 text-sm space-y-2">
              <li>• Use SWR for real-time data</li>
              <li>• Implement proper loading states</li>
              <li>• Handle errors gracefully</li>
              <li>• Cache API responses when possible</li>
              <li>• Use ISR for best of both worlds</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
