/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Add your Supabase Storage domain here once product photos are hosted there,
    // e.g. { remotePatterns: [{ hostname: '<project-ref>.supabase.co' }] }
    remotePatterns: []
  }
};

export default nextConfig;
