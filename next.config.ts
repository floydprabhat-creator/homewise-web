import type { NextConfig } from 'next';

const apiUrl = process.env.API_URL ?? 'http://localhost:4000';

const isProduction = process.env.NODE_ENV === 'production';

/**
 * Hardening headers for every page. The CSP here only holds directives that cannot break scripts or
 * styles: no framing (clickjacking), no plugins, and a fixed base URL and form target. A strict
 * script-src needs per-request nonces and dynamic rendering, which is a separate change.
 */
const securityHeaders = [
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Content-Security-Policy', value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'" },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
  // Only over https: sending it in local development would pin http://localhost to https.
  ...(isProduction ? [{ key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' }] : []),
];

const nextConfig: NextConfig = {
  // Keep the dev badge clear of the sidebar's theme toggle and log out button (bottom-left).
  devIndicators: { position: 'bottom-right' },
  experimental: {
    agentUpgrade: 'security',
    // Requests are buffered for proxy.ts, capped at 10 MB by default. Spending entries carry up to
    // 3 files of 5 MB each (see MAX_FILE_BYTES in the API), plus form fields.
    proxyClientMaxBodySize: '16mb',
  },
  async headers() {
    // Pages only: /api/* is answered by the API, which sets its own headers.
    return [{ source: '/((?!api/).*)', headers: securityHeaders }];
  },
  async rewrites() {
    return [{ source: '/api/:path*', destination: `${apiUrl}/api/:path*` }];
  },
};

export default nextConfig;
