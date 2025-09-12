import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
	// Beispiel: Weiterleitung, Logging, Auth etc.
	console.log('Middleware aktiv:', request.url);
	return NextResponse.next();
}

export const config = {
	matcher: ['/((?!api/auth).*)'], // schließt alle /api/auth-Routen aus
};
