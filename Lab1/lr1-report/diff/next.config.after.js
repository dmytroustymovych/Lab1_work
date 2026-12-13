/** @type {import('next').NextConfig} */ 
 
const securityHeaders = [ 
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" }, 
  { key: "X-Content-Type-Options", value: "nosniff" }, 
  { key: "X-Frame-Options", value: "DENY" }, 
  { key: "Referrer-Policy", value: "no-referrer" }, 
  { key: "Permissions-Policy", value: "geolocation=(), camera=(), microphone=()" }, 
]; 
 
const nextConfig = { 
  reactStrictMode: true, 
  poweredByHeader: false, 
  async headers() { 
    return [{ source: "/:path*", headers: securityHeaders }]; 
  }, 
}; 
 
module.exports = nextConfig; 