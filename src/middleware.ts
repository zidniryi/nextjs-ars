import {NextRequest, NextResponse} from 'next/server';

// Mock user authentication - in a real app, this would check JWT tokens, sessions, etc.
const isAuthenticated = (request: NextRequest): boolean => {
	// Check for authentication token in cookies or headers
	const token = request.cookies.get('auth-token')?.value;
	const authHeader = request.headers.get('authorization');

	// Simple mock authentication - in reality, you'd validate the token
	return !!(token || authHeader);
};

// Mock admin check - in a real app, this would check user roles/permissions
const isAdmin = (request: NextRequest): boolean => {
	const role = request.cookies.get('user-role')?.value;
	return role === 'admin';
};

export function middleware(request: NextRequest) {
	const {pathname} = request.nextUrl;

	// Log all requests for demonstration
	console.log(`[Middleware] ${request.method} ${pathname} - ${new Date().toISOString()}`);

	// Add custom headers to all responses
	const response = NextResponse.next();
	response.headers.set('X-Custom-Header', 'Next.js Learning Project');
	response.headers.set('X-Middleware-Processed', 'true');

	// Authentication middleware
	if (pathname.startsWith('/dashboard')) {
		if (!isAuthenticated(request)) {
			// Redirect to login page
			const loginUrl = new URL('/login', request.url);
			loginUrl.searchParams.set('redirect', pathname);
			return NextResponse.redirect(loginUrl);
		}
	}

	// Admin-only routes
	if (pathname.startsWith('/admin')) {
		if (!isAuthenticated(request)) {
			const loginUrl = new URL('/login', request.url);
			loginUrl.searchParams.set('redirect', pathname);
			return NextResponse.redirect(loginUrl);
		}

		if (!isAdmin(request)) {
			// Redirect to unauthorized page
			return NextResponse.redirect(new URL('/unauthorized', request.url));
		}
	}

	// API rate limiting (simple example)
	if (pathname.startsWith('/api/')) {
		const ip = request.ip || request.headers.get('x-forwarded-for') || 'unknown';
		const userAgent = request.headers.get('user-agent') || 'unknown';

		// Add rate limiting headers
		response.headers.set('X-Rate-Limit-Limit', '100');
		response.headers.set('X-Rate-Limit-Remaining', '99');
		response.headers.set('X-Rate-Limit-Reset', new Date(Date.now() + 3600000).toISOString());

		// Log API requests
		console.log(`[API Request] ${ip} - ${userAgent} - ${pathname}`);
	}

	// Geo-blocking example (block requests from certain countries)
	const country = request.geo?.country;
	if (country === 'XX') { // Replace with actual country code to block
		return new NextResponse('Access denied from your location', {status: 403});
	}

	// A/B testing middleware
	if (pathname === '/') {
		const variant = Math.random() > 0.5 ? 'A' : 'B';
		response.cookies.set('ab-test-variant', variant, {
			maxAge: 60 * 60 * 24 * 7, // 7 days
			httpOnly: true,
			secure: process.env.NODE_ENV === 'production'
		});
	}

	// Security headers
	response.headers.set('X-Frame-Options', 'DENY');
	response.headers.set('X-Content-Type-Options', 'nosniff');
	response.headers.set('Referrer-Policy', 'origin-when-cross-origin');

	// CORS headers for API routes
	if (pathname.startsWith('/api/')) {
		response.headers.set('Access-Control-Allow-Origin', '*');
		response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
		response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');
	}

	return response;
}

// Configure which paths the middleware should run on
export const config = {
	matcher: [
		/*
		 * Match all request paths except for the ones starting with:
		 * - _next/static (static files)
		 * - _next/image (image optimization files)
		 * - favicon.ico (favicon file)
		 * - public folder
		 */
		'/((?!_next/static|_next/image|favicon.ico|public/).*)',
	],
};

