/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
        domains: ["images.unsplash.com"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "3xyzelvm2r.ucarecd.net",
      },
       {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "**.ucarecdn.net", // fallback for other Uploadcare URLs
      },
    ],
  },
    async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "http://backend:8080/api/:path*", // Docker internal
      },
    ];
  },

};

module.exports = nextConfig;