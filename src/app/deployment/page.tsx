'use client';

import {useState, useEffect} from 'react';

export default function DeploymentGuide() {
  const [envVars, setEnvVars] = useState<Record<string, string | undefined> | null>(null);

  useEffect(() => {
    // Show environment variables (only public ones for security)
    const publicEnvVars = {
      NODE_ENV: process.env.NODE_ENV,
      NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
      NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME,
      NEXT_PUBLIC_ENABLE_ANALYTICS: process.env.NEXT_PUBLIC_ENABLE_ANALYTICS,
    };
    setEnvVars(publicEnvVars);
  }, []);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="learning-card">
        <span className="concept-badge">Deployment & Environment</span>
        <h1 className="text-3xl font-bold mb-6">Deployment Guide</h1>

        <div className="mb-8">
          <p className="text-lg text-gray-600 mb-4">
            Learn how to deploy your Next.js application to production with proper environment configuration,
            CI/CD pipelines, and best practices.
          </p>
        </div>

        {/* Environment Variables */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Environment Variables</h2>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
            <h3 className="font-semibold text-blue-800 mb-3">Current Environment Variables</h3>
            {envVars ? (
              <div className="space-y-2">
                {Object.entries(envVars).map(([key, value]) => (
                  <div key={key} className="flex items-center">
                    <span className="font-mono text-sm bg-white px-2 py-1 rounded border w-48">{key}</span>
                    <span className="ml-4 text-sm text-gray-600">{value ?? 'Not set'}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-blue-700">Loading environment variables...</p>
            )}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="font-semibold mb-3">Environment Files</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="font-mono bg-gray-100 px-2 py-1 rounded">.env.local</span>
                  <span className="ml-2 text-gray-600">Local development (ignored by git)</span>
                </div>
                <div>
                  <span className="font-mono bg-gray-100 px-2 py-1 rounded">.env.production</span>
                  <span className="ml-2 text-gray-600">Production environment</span>
                </div>
                <div>
                  <span className="font-mono bg-gray-100 px-2 py-1 rounded">.env.example</span>
                  <span className="ml-2 text-gray-600">Template file (committed to git)</span>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="font-semibold mb-3">Variable Types</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="font-mono bg-blue-100 px-2 py-1 rounded">NEXT_PUBLIC_*</span>
                  <span className="ml-2 text-gray-600">Exposed to browser</span>
                </div>
                <div>
                  <span className="font-mono bg-green-100 px-2 py-1 rounded">API_KEY</span>
                  <span className="ml-2 text-gray-600">Server-side only</span>
                </div>
                <div>
                  <span className="font-mono bg-orange-100 px-2 py-1 rounded">DATABASE_URL</span>
                  <span className="ml-2 text-gray-600">Database connection</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Deployment Platforms */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Deployment Platforms</h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="font-semibold mb-3 flex items-center">
                <span className="text-black text-xl mr-2">▲</span>
                Vercel
              </h3>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Zero-config deployment</li>
                <li>• Automatic HTTPS</li>
                <li>• Edge functions</li>
                <li>• Built-in analytics</li>
                <li>• Git integration</li>
              </ul>
              <div className="mt-4">
                <code className="text-xs bg-gray-100 p-2 rounded block">
                  vercel --prod
                </code>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="font-semibold mb-3 flex items-center">
                <span className="text-green-600 text-xl mr-2">●</span>
                Netlify
              </h3>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Static site hosting</li>
                <li>• Form handling</li>
                <li>• Edge functions</li>
                <li>• Split testing</li>
                <li>• Git integration</li>
              </ul>
              <div className="mt-4">
                <code className="text-xs bg-gray-100 p-2 rounded block">
                  netlify deploy --prod
                </code>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="font-semibold mb-3 flex items-center">
                <span className="text-orange-600 text-xl mr-2">☁</span>
                AWS Amplify
              </h3>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Full-stack hosting</li>
                <li>• Database integration</li>
                <li>• Authentication</li>
                <li>• API management</li>
                <li>• Scalable infrastructure</li>
              </ul>
              <div className="mt-4">
                <code className="text-xs bg-gray-100 p-2 rounded block">
                  amplify publish
                </code>
              </div>
            </div>
          </div>
        </div>

        {/* CI/CD Pipeline */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">CI/CD Pipeline</h2>

          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="font-semibold mb-3">GitHub Actions Workflow</h3>
            <div className="code-example text-sm">
              <pre><code>{`name: Deploy to Vercel

on:
  push:
    branches: [ main ]

jobs:
  build-and-test:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v4
    - uses: actions/setup-node@v4
      with:
        node-version: '18'
    - run: npm ci
    - run: npm run lint
    - run: npm run build
    
  deploy:
    needs: build-and-test
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v4
    - uses: amondnet/vercel-action@v25
      with:
        vercel-token: YOUR_VERCEL_TOKEN
        vercel-args: '--prod'`}</code></pre>
            </div>
          </div>
        </div>

        {/* Best Practices */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h3 className="font-semibold text-green-800 mb-3">Deployment Best Practices</h3>
            <ul className="text-green-700 text-sm space-y-2">
              <li>• Use environment variables for configuration</li>
              <li>• Set up proper CI/CD pipelines</li>
              <li>• Enable HTTPS in production</li>
              <li>• Configure proper caching headers</li>
              <li>• Monitor performance and errors</li>
              <li>• Use staging environments</li>
              <li>• Implement proper error handling</li>
            </ul>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="font-semibold text-blue-800 mb-3">Security Considerations</h3>
            <ul className="text-blue-700 text-sm space-y-2">
              <li>• Never commit secrets to git</li>
              <li>• Use secure environment variables</li>
              <li>• Enable security headers</li>
              <li>• Implement rate limiting</li>
              <li>• Use HTTPS everywhere</li>
              <li>• Regular dependency updates</li>
              <li>• Monitor for vulnerabilities</li>
            </ul>
          </div>
        </div>

        {/* Quick Deploy Steps */}
        <div className="mt-8 p-4 bg-orange-50 rounded-lg border border-orange-200">
          <h3 className="font-semibold text-orange-800 mb-2">Quick Deploy to Vercel:</h3>
          <div className="text-orange-700 text-sm space-y-1">
            <p>1. Install Vercel CLI: <code className="bg-orange-100 px-1 rounded">npm i -g vercel</code></p>
            <p>2. Login: <code className="bg-orange-100 px-1 rounded">vercel login</code></p>
            <p>3. Deploy: <code className="bg-orange-100 px-1 rounded">vercel --prod</code></p>
            <p>4. Set environment variables in Vercel dashboard</p>
            <p>5. Connect your GitHub repository for automatic deployments</p>
          </div>
        </div>
      </div>
    </div>
  );
}
